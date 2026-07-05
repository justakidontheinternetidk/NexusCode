/**
 * Google Calendar & Gmail Integration Script
 * 
 * This script demonstrates how to:
 * 1. Authenticate with Google APIs using OAuth 2.0
 * 2. Read upcoming calendar events
 * 3. Create a draft email in Gmail
 * 
 * Setup Instructions:
 * 1. Create a project in Google Cloud Console
 * 2. Enable Google Calendar API and Gmail API
 * 3. Create OAuth 2.0 credentials (Desktop application)
 * 4. Download credentials and save as 'credentials.json'
 * 5. Run: npm install google-auth-library google-calendar google-gmail
 */

const fs = require('fs').promises;
const path = require('path');
const { google } = require('googleapis');
const { authenticate } = require('@google-cloud/local-auth');

// Configuration
const SCOPES = [
  'https://www.googleapis.com/auth/calendar.readonly',
  'https://www.googleapis.com/auth/gmail.modify',
];

const CREDENTIALS_PATH = path.join(process.cwd(), 'credentials.json');
const TOKEN_PATH = path.join(process.cwd(), 'token.json');

/**
 * Loads previously authorized user credentials from the save file.
 */
async function loadSavedCredentialsIfExist() {
  try {
    const content = await fs.readFile(TOKEN_PATH);
    const credentials = JSON.parse(content);
    return google.auth.fromJSON(credentials);
  } catch (err) {
    return null;
  }
}

/**
 * Serializes credentials to a file compatible with GoogleAuth.fromJSON.
 */
async function saveCredentials(client) {
  const content = await fs.readFile(CREDENTIALS_PATH);
  const keys = JSON.parse(content);
  const key = keys.installed || keys.web;
  const payload = {
    type: 'authorized_user',
    client_id: key.client_id,
    client_secret: key.client_secret,
    refresh_token: client.credentials.refresh_token,
  };
  await fs.writeFile(TOKEN_PATH, JSON.stringify(payload));
}

/**
 * Load or request or refresh the access token for the application.
 */
async function authorize() {
  let client = await loadSavedCredentialsIfExist();
  if (client) {
    return client;
  }

  client = await authenticate({
    scopes: SCOPES,
    keyfilePath: CREDENTIALS_PATH,
  });

  if (client.credentials) {
    await saveCredentials(client);
  }

  return client;
}

/**
 * Fetches the next 10 upcoming calendar events
 */
async function getUpcomingEvents(auth) {
  const calendar = google.calendar({ version: 'v3', auth });

  try {
    const res = await calendar.events.list({
      calendarId: 'primary',
      timeMin: new Date().toISOString(),
      maxResults: 10,
      singleEvents: true,
      orderBy: 'startTime',
    });

    const events = res.data.items;

    if (!events || events.length === 0) {
      console.log('No upcoming events found.');
      return events;
    }

    console.log('\n📅 Upcoming Events:');
    console.log('='.repeat(60));

    events.forEach((event, index) => {
      const start = event.start.dateTime || event.start.date;
      console.log(`${index + 1}. ${event.summary}`);
      console.log(`   Time: ${new Date(start).toLocaleString()}`);
      if (event.description) {
        console.log(`   Description: ${event.description}`);
      }
      console.log();
    });

    return events;
  } catch (error) {
    console.error('Error fetching calendar events:', error);
    throw error;
  }
}

/**
 * Creates a draft email in Gmail
 */
async function createGmailDraft(auth, to, subject, body) {
  const gmail = google.gmail({ version: 'v1', auth });

  // Create email content
  const email = [
    `To: ${to}`,
    `Subject: ${subject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    '',
    body,
  ].join('\n');

  // Encode to base64url
  const encodedEmail = Buffer.from(email)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');

  try {
    const res = await gmail.users.drafts.create({
      userId: 'me',
      requestBody: {
        message: {
          raw: encodedEmail,
        },
      },
    });

    console.log('✉️  Gmail Draft Created Successfully!');
    console.log(`Draft ID: ${res.data.id}`);
    console.log(`To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log('\n📝 Draft Preview:');
    console.log('-'.repeat(60));
    console.log(body);
    console.log('-'.repeat(60));

    return res.data;
  } catch (error) {
    console.error('Error creating Gmail draft:', error);
    throw error;
  }
}

/**
 * Main function to orchestrate the workflow
 */
async function main() {
  try {
    console.log('🔐 Authenticating with Google APIs...\n');
    const auth = await authorize();
    console.log('✅ Authentication successful!\n');

    // Get upcoming events
    console.log('📥 Fetching upcoming calendar events...\n');
    const events = await getUpcomingEvents(auth);

    // Create a draft email summarizing the events
    if (events && events.length > 0) {
      const eventSummary = events
        .map((event, index) => {
          const start = event.start.dateTime || event.start.date;
          return `${index + 1}. ${event.summary} - ${new Date(start).toLocaleString()}`;
        })
        .join('\n');

      const emailBody = `Hi,\n\nHere's a summary of your upcoming calendar events:\n\n${eventSummary}\n\nBest regards,\nYour Calendar Assistant`;

      console.log('\n📧 Creating Gmail draft with event summary...\n');
      await createGmailDraft(
        auth,
        'recipient@example.com', // Change this to desired recipient
        'Your Upcoming Calendar Events',
        emailBody
      );

      console.log('\n✨ All done! Check your Gmail drafts to review and send.');
    } else {
      console.log('\n⚠️  No events to include in the draft email.');
    }
  } catch (error) {
    console.error('Fatal error:', error);
    process.exit(1);
  }
}

// Run the script
main();