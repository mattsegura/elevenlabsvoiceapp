# Quick Start Guide

## 1. First Time Setup

```bash
# Install dependencies
npm install

# iOS only: Install pods
cd ios && pod install && cd ..
```

## 2. Configure ElevenLabs

1. Create a `.env` file in the server directory:
```bash
cp server/.env.example server/.env
```

2. Add your ElevenLabs credentials to `server/.env`:
```
ELEVENLABS_API_KEY=your_api_key_here
ELEVENLABS_AGENT_ID=your_agent_id_here
```

## 3. Start the App

### Option 1: Manual Start
```bash
# Terminal 1: Start the backend server
cd server && npm start

# Terminal 2: Start Metro bundler
npx react-native start

# Terminal 3: Run the app
npx react-native run-ios
# OR
npx react-native run-android
```

### Option 2: Using npm scripts
```bash
# For iOS
npm run dev:ios

# For Android
npm run dev:android
```

## 4. Test the App

1. The app should launch with a voice button in the center
2. Tap the button to connect to the AI assistant
3. Grant microphone permissions when prompted
4. Start speaking to interact with the assistant

## Troubleshooting

### Server Connection Issues
- iOS Simulator: Uses `localhost:3001`
- Android Emulator: Uses `10.0.2.2:3001`
- Physical Device: Update the API URL in `src/hooks/useVoiceAgent.js` to your computer's IP address

### Build Issues
- Clean and rebuild:
  ```bash
  # iOS
  cd ios && xcodebuild clean && pod install && cd ..
  
  # Android
  cd android && ./gradlew clean && cd ..
  ```