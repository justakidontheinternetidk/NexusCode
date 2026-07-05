# Google Calendar & Gmail Integration Script

A clean, production-ready Node.js script that demonstrates how to authenticate with Google APIs and integrate Google Calendar and Gmail functionality.

## Features

✨ **Functionality:**
- 🔐 OAuth 2.0 authentication with Google
- 📅 Read upcoming calendar events
- ✉️ Create draft emails in Gmail
- 💾 Token persistence for reuse
- 🎯 Clean error handling

## Prerequisites

- Node.js 14+
- Google Cloud project with APIs enabled
- Google account

## Setup Instructions

### 1. Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable the following APIs:
   - Google Calendar API
   - Gmail API

### 2. Create OAuth 2.0 Credentials

1. Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client ID**
2. Choose **Desktop application**
3. Download the credentials file
4. Rename it to `credentials.json` and place it in your project root

### 3. Install Dependencies

```bash
npm install googleapis @google-cloud/local-auth
```

Or using yarn:
```bash
yarn add googleapis @google-cloud/local-auth
```

### 4. Run the Script

```bash
npm start
```

On first run, you'll be prompted to authorize the application in your browser. The access token will be saved locally in `token.json`.

## How It Works

### Authentication Flow

```
┌─────────────────┐
│  Start Script   │
└────────┬────────┘
         │
         ▼
┌──────────────────────────────┐
│  Check for saved token.json  │
└────────┬─────────────────────┘
         │
    No   ├─ Yes ──▶ Use saved credentials
         │
         ▼
┌─────────────────────────────┐
│  Open browser for OAuth     │
│  User authorizes app        │
└────────┬────────────────────┘
         │
         ▼
┌─────────────────────────────┐
│  Save token for next run    │
└──────────────────────────────┘
```

### Calendar Events Reading

The script fetches the next 10 upcoming events from your primary calendar:
- Sorted by start time
- Includes event title, time, and description
- Displayed in a formatted table

### Gmail Draft Creation

A draft email is automatically created with:
- Summary of all upcoming events
- Recipient email address (customizable)
- Subject line
- Formatted body text

The draft is saved in your Gmail drafts for review before sending.

## Code Structure

### Key Functions

**`authorize()`**
- Loads saved credentials or initiates OAuth flow
- Manages token persistence

**`getUpcomingEvents(auth)`**
- Fetches calendar events
- Formats and displays them
- Returns event data

**`createGmailDraft(auth, to, subject, body)`**
- Creates a draft email
- Handles email encoding
- Returns draft metadata

**`main()`**
- Orchestrates the entire workflow
- Handles errors gracefully

## Customization

### Change Recipient Email

In `main()`, modify this line:
```javascript
await createGmailDraft(
  auth,
  'your-email@example.com', // ← Change this
  'Your Upcoming Calendar Events',
  emailBody
);
```

### Modify Email Template

Edit the `emailBody` string in `main()`:
```javascript
const emailBody = `Your custom email template here...`;
```

### Change Number of Events

In `getUpcomingEvents()`:
```javascript
const res = await calendar.events.list({
  maxResults: 20, // ← Change from 10 to desired number
  // ... rest of config
});
```

## Scopes Explained

The script requests the following OAuth scopes:

- `https://www.googleapis.com/auth/calendar.readonly` - Read-only access to calendar
- `https://www.googleapis.com/auth/gmail.modify` - Full access to Gmail (draft creation)

## Error Handling

The script includes comprehensive error handling:
- Authentication failures
- API errors
- Missing events
- Invalid configurations

All errors are logged with context for debugging.

## Security Considerations

⚠️ **Important:**
- Never commit `credentials.json` to version control
- Never commit `token.json` to version control
- Add both to `.gitignore`
- Use environment variables for sensitive data in production
- Refresh tokens automatically expire for security

### Recommended .gitignore

```
credentials.json
token.json
node_modules/
.env
.env.local
```

## Output Example

```
🔐 Authenticating with Google APIs...

✅ Authentication successful!

📥 Fetching upcoming calendar events...

📅 Upcoming Events:
============================================================
1. Team Meeting
   Time: 1/10/2024, 2:00:00 PM
   Description: Weekly sync

2. Project Deadline
   Time: 1/12/2024, 5:00:00 PM

...

📧 Creating Gmail draft with event summary...

✉️  Gmail Draft Created Successfully!
Draft ID: r1234567890
To: recipient@example.com
Subject: Your Upcoming Calendar Events

📝 Draft Preview:
------------------------------------------------------------
Hi,

Here's a summary of your upcoming calendar events:

1. Team Meeting - 1/10/2024, 2:00:00 PM
2. Project Deadline - 1/12/2024, 5:00:00 PM

Best regards,
Your Calendar Assistant
------------------------------------------------------------

✨ All done! Check your Gmail drafts to review and send.
```

## Troubleshooting

### "credentials.json not found"
Make sure you've downloaded OAuth credentials from Google Cloud Console and placed them in the project root.

### "Token refresh failed"
Delete `token.json` and re-run to re-authenticate.

### "Access denied" errors
Verify that both Google Calendar API and Gmail API are enabled in Google Cloud Console.

### No events displayed
Check that you have upcoming events in your primary calendar.

## Advanced Usage

### TypeScript Version

```typescript
import { google, Auth } from 'googleapis';
import { authenticate } from '@google-cloud/local-auth';

async function getCalendarEvents(auth: Auth.GoogleAuth): Promise<void> {
  const calendar = google.calendar({ version: 'v3', auth });
  // ... implementation
}
```

### Using with Express.js

```javascript
app.get('/sync-calendar', async (req, res) => {
  try {
    const auth = await authorize();
    const events = await getUpcomingEvents(auth);
    res.json({ success: true, events });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

## API Documentation

- [Google Calendar API](https://developers.google.com/calendar/api)
- [Gmail API](https://developers.google.com/gmail/api)
- [Google APIs Node.js Client](https://github.com/googleapis/google-api-nodejs-client)

## License

MIT

## Support

For issues or questions:
1. Check [Google APIs Troubleshooting](https://developers.google.com/calendar/api/guides/auth)
2. Review your OAuth scopes
3. Verify API enablement in Cloud Console