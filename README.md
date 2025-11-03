# Voice AI App with Google Calendar Integration

A React Native application that uses ElevenLabs Conversational AI to create a voice-controlled assistant capable of adding events to Google Calendar.

## Features

- 🎤 Voice conversations powered by ElevenLabs
- 📅 Google Calendar integration for creating events
- 🔐 Secure OAuth authentication with Google
- 📱 Native iOS support (Android coming soon)
- ⚡ Real-time voice processing

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Xcode** (for iOS development) - version 14.0 or higher
- **CocoaPods** - Install with: `sudo gem install cocoapods`
- **React Native CLI** - Install with: `npm install -g react-native-cli`

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd VoiceAIApp
```

### 2. Install Dependencies

```bash
# Install JavaScript dependencies
npm install

# Install iOS dependencies
cd ios
pod install
cd ..
```

### 3. ElevenLabs Setup

1. **Create an ElevenLabs Account**
   - Go to [ElevenLabs](https://elevenlabs.io/)
   - Sign up for an account
   - Navigate to your API settings

2. **Create a Conversational AI Agent**
   - Go to the ElevenLabs dashboard
   - Create a new Conversational AI agent
   - Copy your Agent ID

3. **Configure the Agent with Calendar Tool**

   In the ElevenLabs dashboard, add a new **Client Tool** with the following configuration:

   ```json
   {
     "type": "client",
     "name": "add_calendar_event",
     "description": "Adds an event to the user's calendar. Use this when the user asks to schedule something, create a reminder, or add an event to their calendar.",
     "expects_response": true,
     "response_timeout_secs": 30,
     "parameters": [
       {
         "id": "title",
         "type": "string",
         "required": true,
         "description": "The title/name of the calendar event"
       },
       {
         "id": "startDate",
         "type": "string",
         "required": true,
         "description": "The start date and time in ISO 8601 format (e.g., 2024-01-15T14:00:00Z)"
       },
       {
         "id": "endDate",
         "type": "string",
         "required": false,
         "description": "The end date and time in ISO 8601 format. Optional - defaults to 1 hour after start"
       },
       {
         "id": "notes",
         "type": "string",
         "required": false,
         "description": "Additional notes or description for the event. Optional."
       },
       {
         "id": "location",
         "type": "string",
         "required": false,
         "description": "Location of the event. Optional."
       }
     ]
   }
   ```

4. **Update Agent ID in Code**

   Open `src/hooks/useVoiceAgentSDK.js` and update the `AGENT_ID`:

   ```javascript
   const AGENT_ID = 'your_agent_id_here';
   ```

### 4. Google Calendar API Setup

1. **Create a Google Cloud Project**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one
   - Note your project name/ID

2. **Enable Google Calendar API**
   - In your Google Cloud project, go to "APIs & Services" → "Library"
   - Search for "Google Calendar API"
   - Click "Enable"

3. **Create OAuth Credentials**

   You need to create **two** OAuth 2.0 Client IDs:

   **A. Web Client ID:**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth 2.0 Client ID"
   - Application type: **Web application**
   - Name: "VoiceAI Web Client" (or any name)
   - Click "Create"
   - Copy the **Client ID**

   **B. iOS Client ID:**
   - Click "Create Credentials" → "OAuth 2.0 Client ID" again
   - Application type: **iOS**
   - Name: "VoiceAI iOS Client"
   - Bundle ID: `org.reactjs.native.example.VoiceAIApp` (or your custom bundle ID)
   - Click "Create"
   - Copy the **Client ID**

4. **Configure OAuth Consent Screen**
   - Go to "APIs & Services" → "OAuth consent screen"
   - Choose "External" (unless you have a Google Workspace)
   - Fill in the required fields:
     - App name: "Voice AI App"
     - User support email: Your email
     - Developer contact: Your email
   - Add the following scope:
     - `https://www.googleapis.com/auth/calendar`
   - Add yourself as a test user
   - Save and continue

5. **Update Configuration File**

   Open `src/config/google.js` and add your Client IDs:

   ```javascript
   export const GOOGLE_WEB_CLIENT_ID = 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com';
   export const GOOGLE_IOS_CLIENT_ID = 'YOUR_IOS_CLIENT_ID.apps.googleusercontent.com';
   ```

6. **Update iOS Info.plist**

   The `ios/VoiceAIApp/Info.plist` should already be configured, but verify it contains:

   ```xml
   <key>CFBundleURLTypes</key>
   <array>
     <dict>
       <key>CFBundleTypeRole</key>
       <string>Editor</string>
       <key>CFBundleURLSchemes</key>
       <array>
         <string>com.googleusercontent.apps.YOUR_IOS_CLIENT_ID</string>
       </array>
     </dict>
   </array>
   ```

   Replace `YOUR_IOS_CLIENT_ID` with the numeric part of your iOS Client ID (without `.apps.googleusercontent.com`).

### 5. Running the App

#### iOS

1. **Start Metro Bundler**
   ```bash
   npm start
   ```

2. **Run on iOS Device or Simulator**

   In a new terminal:
   ```bash
   npm run ios
   # or for a specific device
   npx react-native run-ios --device "Your Device Name"
   ```

3. **First Run Permissions**
   - The app will request microphone permission - grant it
   - The app will request calendar permission - grant it

## Usage

1. **Start Conversation**
   - Tap the microphone button in the app
   - Wait for the status to show "Listening"

2. **Add Calendar Events**
   - Say something like: "Add a meeting tomorrow at 2pm called Team Sync"
   - Or: "Schedule a dentist appointment on Friday at 10am"
   - Or: "Create an event called Gym at 6pm today"

3. **First Time Google Sign-In**
   - The first time you try to add a calendar event, you'll be prompted to sign in to Google
   - Complete the OAuth flow in the browser
   - Grant calendar access permissions
   - Return to the app

4. **Verify Events**
   - Open Google Calendar on your device or web
   - Check that the event was created

## Troubleshooting

### Common Issues

#### 1. "GoogleSignin is not configured"
- Make sure you've added both Web Client ID and iOS Client ID to `src/config/google.js`
- Verify the Client IDs are correct (include `.apps.googleusercontent.com`)

#### 2. "OAuth Error: redirect_uri_mismatch"
- Check that your iOS Client ID's Bundle ID matches your app's Bundle ID
- Verify the URL scheme in Info.plist matches your iOS Client ID

#### 3. "API has not been used in project"
- Make sure you've enabled the Google Calendar API in your Google Cloud project
- Wait a few minutes after enabling the API

#### 4. Tool Not Being Called
- Verify the tool is added in the ElevenLabs dashboard
- Check that `expects_response: true` is set
- Ensure the tool name matches exactly: `add_calendar_event`

#### 5. Microphone Not Working
- Check iOS Settings → Privacy → Microphone → VoiceAIApp is enabled
- Restart the app after granting permissions

#### 6. Calendar Events Not Appearing
- Verify you granted calendar access during Google OAuth
- Check the console logs for API errors
- Ensure the Google Calendar API is enabled

### Debug Logs

To see detailed logs:

```bash
# iOS logs
npx react-native log-ios

# Or use Xcode console
# Xcode → Window → Devices and Simulators → Select Device → Open Console
```

Look for logs starting with:
- `🔧` - Tool execution
- `📅` - Calendar operations
- `🔐` - Google Sign-In
- `✅` - Success messages
- `❌` - Error messages

## Project Structure

```
VoiceAIApp/
├── src/
│   ├── components/
│   │   └── VoiceAgentButton.js    # Main voice button UI
│   ├── hooks/
│   │   └── useVoiceAgentSDK.js    # ElevenLabs SDK integration
│   ├── utils/
│   │   ├── googleCalendarHandler.js  # Google Calendar API logic
│   │   └── permissions.js         # Permission handling
│   └── config/
│       └── google.js              # Google OAuth configuration
├── ios/                           # iOS native code
├── App.js                         # Root component
└── package.json                   # Dependencies
```

## Key Files to Customize

1. **Agent Configuration**
   - `src/hooks/useVoiceAgentSDK.js` - Update `AGENT_ID`

2. **Google OAuth**
   - `src/config/google.js` - Update Client IDs

3. **Timezone**
   - `src/utils/googleCalendarHandler.js` - Line 155 & 159
   - Default: `America/Los_Angeles` - Change to your timezone

4. **UI Customization**
   - `App.js` - Main app styling
   - `src/components/VoiceAgentButton.js` - Button design

## Dependencies

Key dependencies used in this project:

- `@elevenlabs/react-native` - ElevenLabs voice AI SDK
- `@react-native-google-signin/google-signin` - Google authentication
- `axios` - HTTP client for API calls
- `react-native` - Mobile framework

## Environment Variables (Optional)

For better security, you can use environment variables instead of hardcoding credentials:

1. Install `react-native-config`:
   ```bash
   npm install react-native-config
   ```

2. Create `.env` file:
   ```
   ELEVENLABS_AGENT_ID=your_agent_id
   GOOGLE_WEB_CLIENT_ID=your_web_client_id
   GOOGLE_IOS_CLIENT_ID=your_ios_client_id
   ```

3. Add `.env` to `.gitignore`

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own applications.

## Support

For issues related to:
- **ElevenLabs**: Check [ElevenLabs Documentation](https://elevenlabs.io/docs)
- **Google Calendar API**: Check [Google Calendar API Docs](https://developers.google.com/calendar/api)
- **React Native**: Check [React Native Docs](https://reactnative.dev/docs/getting-started)

## Acknowledgments

- [ElevenLabs](https://elevenlabs.io/) for the amazing voice AI technology
- [Google Calendar API](https://developers.google.com/calendar) for calendar integration
- React Native community for the framework

## Roadmap

- [ ] Android support
- [ ] Support for updating/deleting events
- [ ] Multiple calendar support
- [ ] Custom voice selection
- [ ] Recurring events support
- [ ] Event reminders
- [ ] Dark mode support

---

Built with ❤️ using ElevenLabs and React Native
