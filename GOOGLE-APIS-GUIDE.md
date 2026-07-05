# Google API Authentication Examples

This directory contains production-ready examples using the official Google APIs client library.

## Files Overview

- **google-calendar-gmail.js** - Complete integration script
- **GOOGLE-APIS-README.md** - Detailed documentation
- **QUICK-START-GOOGLE-APIs.md** - Quick setup guide
- **google-auth-examples.js** - Additional usage examples

## What You Can Do

✅ Authenticate users via OAuth 2.0  
✅ Read calendar events  
✅ Create Gmail drafts  
✅ Handle token persistence  
✅ Error handling & logging  

## Installation

```bash
npm install googleapis @google-cloud/local-auth
```

## Usage

```bash
npm start
```

## Architecture

```
User Browser
    │
    ▼
OAuth 2.0 Flow ◄──────┐
    │                 │
    ▼                 │
Google Authorization   │
    │                 │
    ▼                 │
Save Access Token ────┘
    │
    ▼
Fetch Calendar Events
    │
    ▼
Create Gmail Draft
```

## Features

### 1. OAuth 2.0 Authentication
- Automatic token refresh
- Secure credential storage
- One-time authorization

### 2. Calendar Integration
- Read upcoming events
- Filter by date range
- Format event data

### 3. Gmail Integration
- Create draft emails
- Base64 encoding
- Draft management

### 4. Error Handling
- Try-catch blocks
- Meaningful error messages
- Graceful failure

## Scopes Required

```javascript
const SCOPES = [
  'https://www.googleapis.com/auth/calendar.readonly',
  'https://www.googleapis.com/auth/gmail.modify',
];
```

## Common Tasks

### Fetch Calendar Events
```javascript
const events = await getUpcomingEvents(auth);
events.forEach(event => {
  console.log(event.summary);
});
```

### Create Gmail Draft
```javascript
await createGmailDraft(
  auth,
  'user@gmail.com',
  'Subject Line',
  'Email body text'
);
```

### Handle Authentication
```javascript
const auth = await authorize();
if (auth) {
  // Use authenticated client
}
```

## API Documentation

- [Google Calendar API](https://developers.google.com/calendar/api)
- [Gmail API](https://developers.google.com/gmail/api)
- [googleapis npm package](https://www.npmjs.com/package/googleapis)

## Best Practices

✅ Store credentials.json outside version control  
✅ Use environment variables in production  
✅ Refresh tokens automatically  
✅ Implement proper error handling  
✅ Log API calls for debugging  
✅ Validate user input  
✅ Handle rate limiting  

## Troubleshooting

**Issue**: credentials.json not found  
**Fix**: Download OAuth credentials from Google Cloud Console

**Issue**: "Access denied" errors  
**Fix**: Enable required APIs in Google Cloud Console

**Issue**: Token expired  
**Fix**: Delete token.json and re-authenticate

## Production Deployment

### Environment Variables
```bash
GOOGLE_CREDENTIALS_PATH=/path/to/credentials.json
GOOGLE_TOKEN_PATH=/path/to/token.json
```

### Docker Setup
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
CMD ["npm", "start"]
```

## Advanced Features

- Batch operations
- Pagination
- Event streaming
- Real-time notifications
- Label management
- Thread operations

---

**Status**: ✅ Production Ready  
**Last Updated**: 2024  
**License**: MIT
