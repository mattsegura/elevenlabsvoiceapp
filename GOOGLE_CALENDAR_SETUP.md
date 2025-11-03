# Google Calendar Integration Setup Guide

Your Voice AI app now integrates with **Google Calendar**! Here's how to complete the setup.

## What's Been Done

1. ✅ Installed Google Sign-In package (`@react-native-google-signin/google-signin`)
2. ✅ Installed axios for API calls
3. ✅ Created Google Calendar handler utility ([src/utils/googleCalendarHandler.js](src/utils/googleCalendarHandler.js))
4. ✅ Updated SDK hook to use Google Calendar ([src/hooks/useVoiceAgentSDK.js](src/hooks/useVoiceAgentSDK.js))
5. ✅ Added URL scheme to Info.plist for OAuth callback
6. ✅ Linked iOS native dependencies (82 pods)
7. ✅ App configured to initialize Google Sign-In on startup

## What You Need to Do

### Step 1: Create Google Cloud Project

1. **Go to Google Cloud Console**
   - Visit https://console.cloud.google.com/
   - Sign in with your Google account

2. **Create a new project** (or select existing one)
   - Click "Select a project" dropdown at the top
   - Click "New Project"
   - Enter a name (e.g., "VoiceAI Calendar")
   - Click "Create"

### Step 2: Enable Google Calendar API

1. **Navigate to APIs & Services**
   - In the left sidebar, click "APIs & Services" → "Library"

2. **Enable Calendar API**
   - Search for "Google Calendar API"
   - Click on it
   - Click "Enable"

### Step 3: Create OAuth Credentials

1. **Go to Credentials**
   - Click "APIs & Services" → "Credentials"

2. **Configure OAuth Consent Screen** (if not already done)
   - Click "OAuth consent screen" tab
   - Select "External" (unless you have a Google Workspace)
   - Click "Create"
   - Fill in:
     - App name: "VoiceAI App"
     - User support email: Your email
     - Developer contact email: Your email
   - Click "Save and Continue"
   - Scopes: Click "Add or Remove Scopes"
     - Search for "Google Calendar API"
     - Select `.../auth/calendar` scope
     - Click "Update"
   - Click "Save and Continue"
   - Add test users (your Google account email)
   - Click "Save and Continue"

3. **Create OAuth Client ID - Web Application**
   - Go back to "Credentials" tab
   - Click "Create Credentials" → "OAuth client ID"
   - Application type: **Web application**
   - Name: "VoiceAI Web Client"
   - No need to add Authorized redirect URIs
   - Click "Create"
   - **COPY the Client ID** - you'll need this!

4. **Create OAuth Client ID - iOS** (for the URL scheme)
   - Click "Create Credentials" → "OAuth client ID" again
   - Application type: **iOS**
   - Name: "VoiceAI iOS"
   - Bundle ID: `org.reactjs.native.example.VoiceAIApp` (or your actual bundle ID)
   - Click "Create"
   - Note the iOS URL scheme shown (it will look like: `com.googleusercontent.apps.123456789-xxxxx`)

### Step 4: Configure Your App

1. **Update Google Client ID**
   - Open [src/config/google.js](src/config/google.js)
   - Replace `YOUR_WEB_CLIENT_ID_HERE` with the **Web Client ID** from Step 3
   - Example:
     ```javascript
     export const GOOGLE_WEB_CLIENT_ID = '123456789-abcdefghijk.apps.googleusercontent.com';
     ```

2. **Update Info.plist URL Scheme**
   - Open [ios/VoiceAIApp/Info.plist](ios/VoiceAIApp/Info.plist)
   - Find `CFBundleURLSchemes` (line 67)
   - Replace `YOUR-CLIENT-ID-HERE` with just the client ID part (without `.apps.googleusercontent.com`)
   - Example: If your iOS Client ID is `123456789-abcdef.apps.googleusercontent.com`
     ```xml
     <string>com.googleusercontent.apps.123456789-abcdef</string>
     ```

### Step 5: Rebuild and Run

1. **Kill any running builds**
   ```bash
   # Stop the Metro bundler
   # Stop any iOS simulators
   ```

2. **Clean and rebuild**
   ```bash
   cd ios && pod install && cd ..
   npm run ios
   ```

3. **First run: Sign in to Google**
   - When you first try to add a calendar event, the app will prompt you to sign in to Google
   - Choose your Google account
   - Grant calendar permissions
   - You'll be signed in for future uses

## How It Works

1. **User speaks:** "Hey, add a meeting with John tomorrow at 3pm"

2. **Agent processes:** The AI understands the request and extracts:
   - Title: "Meeting with John"
   - Date: Tomorrow at 3pm (converted to ISO format)

3. **Agent calls tool:** ElevenLabs invokes `add_calendar_event` with parameters

4. **App handles it:**
   - Your app receives the tool call via `onToolCall`
   - Google Calendar handler checks if user is signed in
   - If not signed in, prompts Google Sign-In
   - Makes API call to Google Calendar
   - Event is created in Google Calendar
   - User sees confirmation alert

5. **Agent responds:** "I've added the meeting with John to your Google Calendar for tomorrow at 3pm"

## Testing

1. Launch the app
2. Tap the voice button to connect
3. Try saying:
   - "Add a dentist appointment tomorrow at 2pm"
   - "Schedule a team meeting next Monday at 10am"
   - "Create a calendar event called 'Gym' for 6pm today"
   - "Add a reminder to call mom in 2 hours"

4. **First time:** You'll be prompted to sign in to Google and grant calendar access

5. **Verify:** Check your Google Calendar (calendar.google.com or Google Calendar app)

## Troubleshooting

### "Sign-in failed" or "Invalid client ID"
- Make sure you copied the **Web Client ID** (not iOS Client ID) to [src/config/google.js](src/config/google.js)
- The client ID should end with `.apps.googleusercontent.com`

### "Redirect URI mismatch"
- Make sure the URL scheme in [Info.plist](ios/VoiceAIApp/Info.plist) matches your iOS Client ID
- It should be in the format: `com.googleusercontent.apps.YOUR-CLIENT-ID`

### "Calendar permission denied"
- Make sure you added the calendar scope (`.../auth/calendar`) in the OAuth consent screen
- Try signing out and signing in again

### "Tool not being called by agent"
- Make sure you've updated the ElevenLabs agent's system prompt (see original [CALENDAR_SETUP.md](CALENDAR_SETUP.md))
- The tool should still be configured as `add_calendar_event` in the ElevenLabs dashboard

### "User not signed in" errors
- The app will automatically prompt sign-in when needed
- If sign-in doesn't work, check your OAuth credentials in Google Cloud Console

## Sign Out (for testing)

If you need to test the sign-in flow again or switch accounts, you can add a sign-out button. Add this to your component:

```javascript
import googleCalendarHandler from './src/utils/googleCalendarHandler';

// In your component:
<Button
  title="Sign Out of Google"
  onPress={() => googleCalendarHandler.signOut()}
/>
```

## Advanced: Customizing Time Zone

The calendar handler currently uses `America/Los_Angeles` as the default time zone. To make it dynamic:

1. Install a time zone package: `npm install react-native-localize`
2. Update [src/utils/googleCalendarHandler.js](src/utils/googleCalendarHandler.js) line 142 to use:
   ```javascript
   import { getTimeZone } from 'react-native-localize';

   timeZone: getTimeZone(),
   ```

## Next Steps

After completing the setup:
1. Test the calendar integration thoroughly
2. Consider adding features like:
   - List events
   - Delete events
   - Update events
   - Check availability
3. These can be added by extending [src/utils/googleCalendarHandler.js](src/utils/googleCalendarHandler.js)

## Security Notes

- Never commit your Google Client ID to a public repository
- Consider using environment variables for the client ID
- The OAuth flow is secure and follows Google's best practices
- Access tokens are managed automatically and refreshed when needed
