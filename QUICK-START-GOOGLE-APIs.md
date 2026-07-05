# Google Calendar & Gmail Integration - Quick Start

## 5-Minute Setup

### Step 1: Get Credentials
1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Create project → Enable APIs (Calendar + Gmail)
3. Create OAuth 2.0 Desktop credentials
4. Download and save as `credentials.json`

### Step 2: Install & Run
```bash
npm install googleapis @google-cloud/local-auth
npm start
```

### Step 3: Authorize
- Browser opens automatically
- Click "Allow" to authorize
- Token saves automatically

### Step 4: Done! 
Calendar events are fetched and Gmail draft is created 🎉

---

## What the Script Does

```
┌──────────────────────────────────────────────┐
│  1. Authenticate with Google OAuth           │
├──────────────────────────────────────────────┤
│  2. Fetch upcoming calendar events (10 next) │
├──────────────────────────────────────────────┤
│  3. Create Gmail draft with event summary    │
├──────────────────────────────────────────────┤
│  4. Display results and save tokens          │
└──────────────────────────────────────────────┘
```

## File Structure

```
your-project/
├── google-calendar-gmail.js    (Main script)
├── credentials.json            (OAuth credentials) 
├── token.json                  (Auto-generated token)
├── package.json                (Dependencies)
└── .gitignore                  (Exclude sensitive files)
```

## Key Code Sections

### Authentication
```javascript
const auth = await authorize();
// Handles OAuth 2.0 flow and token persistence
```

### Fetch Calendar Events
```javascript
const events = await getUpcomingEvents(auth);
// Returns array of upcoming events
```

### Create Gmail Draft
```javascript
await createGmailDraft(auth, 'recipient@example.com', 'Subject', 'Body');
// Draft saved to Gmail for review
```

## Customization

**Change recipient email:**
```javascript
'recipient@example.com' → 'your-email@gmail.com'
```

**Change max events:**
```javascript
maxResults: 10 → maxResults: 20
```

**Custom email body:**
Edit the `emailBody` variable in `main()`

## Troubleshooting

| Problem | Solution |
|---------|----------|
| credentials.json not found | Download from Google Cloud Console |
| "Access denied" | Enable Calendar + Gmail APIs |
| No events shown | Check you have upcoming calendar events |
| Token issues | Delete token.json and re-run |

## Security

Add to `.gitignore`:
```
credentials.json
token.json
node_modules/
```

Never commit OAuth credentials to git!

## Next Steps

- ✅ Run the basic script
- ⚡ Customize for your needs
- 🔄 Integrate into your application
- 📦 Deploy with environment variables

---

**Ready to use! Just download credentials and run `npm start` 🚀**
