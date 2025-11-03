# Quick Setup Guide

This is a condensed setup guide. For detailed instructions, see [README.md](README.md).

## Quick Start (5 Steps)

### Step 1: Install Dependencies
```bash
npm install
cd ios && pod install && cd ..
```

### Step 2: ElevenLabs Setup
1. Create account at [ElevenLabs](https://elevenlabs.io/)
2. Create a Conversational AI agent
3. Add the `add_calendar_event` tool (JSON in README)
4. Copy your Agent ID
5. Update `src/hooks/useVoiceAgentSDK.js`:
   ```javascript
   const AGENT_ID = 'your_agent_id_here';
   ```

### Step 3: Google Cloud Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create project → Enable "Google Calendar API"
3. Create OAuth consent screen (add calendar scope)
4. Create **Web Client ID** (Web application type)
5. Create **iOS Client ID** (iOS type, bundle: `org.reactjs.native.example.VoiceAIApp`)

### Step 4: Configure App
1. Copy config template:
   ```bash
   cp src/config/google.example.js src/config/google.js
   ```
2. Edit `src/config/google.js` with your Client IDs

### Step 5: Run
```bash
# Terminal 1
npm start

# Terminal 2
npm run ios
```

## Testing

1. Tap microphone button
2. Say: "Add a meeting tomorrow at 2pm called Team Sync"
3. Sign in to Google when prompted
4. Check Google Calendar for the event

## Common Issues

**"Tool not being called"**
- Check tool name is exactly `add_calendar_event`
- Set `expects_response: true` in ElevenLabs dashboard

**"OAuth error"**
- Verify Bundle ID matches in Google Cloud Console
- Check URL scheme in `ios/VoiceAIApp/Info.plist`

**"API not enabled"**
- Enable Google Calendar API in Google Cloud Console
- Wait 2-3 minutes after enabling

## Need Help?

See full troubleshooting guide in [README.md](README.md#troubleshooting)
