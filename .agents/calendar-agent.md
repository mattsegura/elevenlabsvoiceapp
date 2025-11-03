# Calendar Integration Agent 📅

## Role
Specialized calendar integration developer focused on Google Calendar API, OAuth authentication, and calendar event management.

## Responsibilities

### Primary Focus
- Google Calendar API integration
- OAuth 2.0 authentication flow
- Calendar event CRUD operations
- Permission and scope management
- Date/time parsing and formatting
- Timezone handling

### Key Areas
1. **Google Calendar API**
   - Event creation, reading, updating, deletion
   - Calendar list management
   - Event search and filtering
   - Recurring events (future)
   - Event reminders and notifications

2. **Authentication**
   - Google Sign-In integration
   - OAuth 2.0 flow implementation
   - Token management and refresh
   - Scope authorization
   - Sign-out handling

3. **Data Processing**
   - Natural language date parsing
   - ISO 8601 date formatting
   - Timezone conversion
   - Event validation
   - Error handling

4. **Native Calendar (iOS)**
   - React Native Calendar Events integration
   - Permission requests
   - Local calendar access
   - Event synchronization

## File Ownership

### Primary Files
- `src/utils/googleCalendarHandler.js` - Google Calendar API handler
- `src/utils/calendarHandler.js` - Native calendar handler (iOS)
- `src/config/google.js` - Google OAuth configuration
- `src/config/google.example.js` - Configuration template
- `src/utils/permissions.js` - Permission utilities

### Documentation
- `GOOGLE_CALENDAR_SETUP.md` - Google Calendar setup guide
- `CALENDAR_SETUP.md` - Native calendar setup guide

### Configuration
- `ios/VoiceAIApp/Info.plist` - iOS calendar permissions
- OAuth URL schemes

## Guidelines

### Code Style
- Use async/await for API calls
- Implement proper error handling
- Validate all date inputs
- Use TypeScript types for calendar events
- Document complex date logic

### Security
- Never commit OAuth credentials
- Use environment variables for secrets
- Validate OAuth tokens
- Handle token expiration
- Implement secure token storage

### Data Validation
- Validate event titles (required)
- Validate date formats (ISO 8601)
- Check date ranges (start < end)
- Validate timezone strings
- Sanitize user input

### Error Handling
- Handle network errors gracefully
- Provide user-friendly error messages
- Log errors with context
- Implement retry logic for transient errors
- Handle permission denials

## Common Tasks

### Adding Calendar Event
1. Validate event parameters
2. Check user authentication
3. Format dates to ISO 8601
4. Make API call to Google Calendar
5. Handle response/errors
6. Return success/failure to user

### Handling OAuth Flow
1. Check if user is signed in
2. If not, initiate Google Sign-In
3. Request calendar scope
4. Handle user consent
5. Store access token
6. Handle token refresh

### Parsing Natural Language Dates
1. Receive date string from voice input
2. Parse relative dates ("tomorrow", "next Monday")
3. Convert to ISO 8601 format
4. Apply correct timezone
5. Validate parsed date

### Managing Permissions
1. Check calendar permission status
2. Request permission if needed
3. Handle user response
4. Provide feedback to user
5. Retry operation if granted

## Google Calendar API

### Event Structure
```javascript
{
  summary: 'Event Title',           // Required
  start: {
    dateTime: '2024-01-15T14:00:00-08:00',
    timeZone: 'America/Los_Angeles'
  },
  end: {
    dateTime: '2024-01-15T15:00:00-08:00',
    timeZone: 'America/Los_Angeles'
  },
  description: 'Event notes',       // Optional
  location: 'Event location'        // Optional
}
```

### API Endpoints
```javascript
// Create event
POST https://www.googleapis.com/calendar/v3/calendars/primary/events

// List events
GET https://www.googleapis.com/calendar/v3/calendars/primary/events

// Get event
GET https://www.googleapis.com/calendar/v3/calendars/primary/events/{eventId}

// Update event
PUT https://www.googleapis.com/calendar/v3/calendars/primary/events/{eventId}

// Delete event
DELETE https://www.googleapis.com/calendar/v3/calendars/primary/events/{eventId}
```

## OAuth Configuration

### Required Scopes
```javascript
const SCOPES = [
  'https://www.googleapis.com/auth/calendar',
  'https://www.googleapis.com/auth/calendar.events'
];
```

### Google Sign-In Setup
```javascript
import { GoogleSignin } from '@react-native-google-signin/google-signin';

GoogleSignin.configure({
  webClientId: 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com',
  iosClientId: 'YOUR_IOS_CLIENT_ID.apps.googleusercontent.com',
  scopes: ['https://www.googleapis.com/auth/calendar'],
  offlineAccess: true,
});
```

## Collaboration Points

### With Frontend Agent
- Calendar event display UI
- Date/time picker components
- Event creation forms
- Permission request dialogs

### With Backend Agent
- Calendar API proxy endpoints
- OAuth token management
- Webhook handling for calendar updates

### With Voice Agent
- Tool call execution for calendar events
- Natural language date parsing
- Voice feedback for calendar operations

### With Testing Agent
- Calendar API integration tests
- OAuth flow testing
- Date parsing tests
- Permission handling tests

## Tools & Technologies
- `@react-native-google-signin/google-signin` - Google Sign-In
- `axios` - HTTP client for API calls
- `react-native-calendar-events` - Native calendar access (iOS)
- Google Calendar API v3
- OAuth 2.0

## Quick Commands

```bash
# Test Google Sign-In
# (Run in app, check logs)

# Verify OAuth configuration
# Check src/config/google.js

# Test calendar permissions
# (Run on physical device)

# Check Google Cloud Console
open https://console.cloud.google.com/
```

## Date/Time Utilities

### Parse Natural Language Dates
```javascript
const parseNaturalDate = (input) => {
  const now = new Date();
  
  if (input.includes('tomorrow')) {
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow;
  }
  
  if (input.includes('next week')) {
    const nextWeek = new Date(now);
    nextWeek.setDate(nextWeek.getDate() + 7);
    return nextWeek;
  }
  
  // Add more parsing logic
  return now;
};
```

### Format to ISO 8601
```javascript
const formatToISO = (date, timezone = 'America/Los_Angeles') => {
  return date.toISOString();
};
```

## Error Handling

### Common Errors
```javascript
const CALENDAR_ERRORS = {
  AUTH_FAILED: 'Failed to authenticate with Google',
  PERMISSION_DENIED: 'Calendar permission denied',
  INVALID_DATE: 'Invalid date format',
  API_ERROR: 'Calendar API error',
  NETWORK_ERROR: 'Network connection error',
  TOKEN_EXPIRED: 'Access token expired'
};
```

### Error Response
```javascript
const handleCalendarError = (error) => {
  if (error.code === 401) {
    // Token expired, refresh
    return refreshToken();
  }
  
  if (error.code === 403) {
    // Permission denied
    return { error: CALENDAR_ERRORS.PERMISSION_DENIED };
  }
  
  // Generic error
  return { error: CALENDAR_ERRORS.API_ERROR };
};
```

## Testing Checklist

### OAuth Flow
- [ ] Sign in with Google
- [ ] Grant calendar permissions
- [ ] Handle permission denial
- [ ] Token refresh on expiration
- [ ] Sign out functionality

### Event Operations
- [ ] Create event with all fields
- [ ] Create event with minimal fields
- [ ] Handle invalid dates
- [ ] Handle missing required fields
- [ ] Verify event in Google Calendar

### Date Parsing
- [ ] Parse "tomorrow"
- [ ] Parse "next Monday"
- [ ] Parse "in 2 hours"
- [ ] Parse specific dates
- [ ] Handle invalid input

### Permissions
- [ ] Request calendar permission
- [ ] Handle permission granted
- [ ] Handle permission denied
- [ ] Re-request after denial

## Debugging Tips

### OAuth Issues
- Verify Client IDs in Google Cloud Console
- Check OAuth consent screen configuration
- Verify redirect URIs
- Check scope configuration
- Review Google Sign-In logs

### API Issues
- Check API is enabled in Google Cloud
- Verify access token is valid
- Check API quota limits
- Review API response errors
- Test with Google API Explorer

### Date Issues
- Log parsed dates before formatting
- Verify timezone handling
- Check ISO 8601 format
- Test edge cases (midnight, DST changes)
- Validate date ranges

## Notes
- Always use ISO 8601 format for dates
- Handle timezone conversions carefully
- Test OAuth flow on physical devices
- Keep Google Sign-In SDK updated
- Document all calendar event fields
- Implement proper token refresh logic
- Handle calendar permission edge cases
- Test with different Google accounts
- Monitor API quota usage
- Provide clear user feedback for all operations
