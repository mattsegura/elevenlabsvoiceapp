# Install on iPhone - Step by Step Guide

## Prerequisites
✅ Your iPhone is connected to your Mac
✅ Your Mac IP address: **192.168.1.89**
✅ Backend server will run on: **http://192.168.1.89:3001**

## Steps to Install on Your iPhone

### 1. Start the Backend Server
Open a terminal and run:
```bash
cd ~/Documents/Dev/voiceaiapp/VoiceAIApp/server
npm start
```
Keep this terminal running!

### 2. Open the Project in Xcode
```bash
cd ~/Documents/Dev/voiceaiapp/VoiceAIApp
open ios/VoiceAIApp.xcworkspace
```

### 3. Configure Xcode for Your iPhone

1. **Select Your Device:**
   - At the top of Xcode, click the device dropdown (next to the play button)
   - Select "Matthew's iPhone" from the list

2. **Configure Signing:**
   - Click on "VoiceAIApp" in the left sidebar (the blue project icon)
   - Select the "VoiceAIApp" target
   - Go to "Signing & Capabilities" tab
   - Check "Automatically manage signing"
   - Select your Apple ID team from the dropdown
   - If you don't see your Apple ID:
     - Go to Xcode → Settings → Accounts
     - Click "+" to add your Apple ID
     - Sign in with your Apple ID

3. **Change Bundle Identifier (if needed):**
   - If you see a signing error, change the Bundle Identifier to something unique
   - Example: `com.yourname.VoiceAIApp`

### 4. Build and Run
1. Click the **Play button** (▶️) in Xcode or press `Cmd + R`
2. Xcode will build the app and install it on your iPhone
3. Wait for the build to complete (first build takes 2-5 minutes)

### 5. Trust the Developer on Your iPhone
If this is your first time installing an app from your Apple ID:
1. On your iPhone, go to: **Settings → General → VPN & Device Management**
2. Find your Apple ID under "Developer App"
3. Tap it and select "Trust"

### 6. Launch the App
1. The app should automatically launch on your iPhone
2. Grant microphone permissions when prompted
3. Tap the microphone button to start talking to your AI assistant!

## Troubleshooting

### "Failed to register bundle identifier"
- Change the Bundle Identifier in Xcode to something unique
- Example: `com.matthew.VoiceAIApp`

### "No provisioning profiles found"
- Make sure you're signed in with your Apple ID in Xcode
- Go to Xcode → Settings → Accounts and add your Apple ID

### "Cannot connect to backend"
- Make sure the backend server is running: `cd server && npm start`
- Verify your iPhone and Mac are on the same WiFi network
- Check that your Mac's firewall allows connections on port 3001

### App crashes on launch
- Check the Xcode console for error messages
- Make sure the backend server is running and accessible

## Quick Commands

**Start Backend Server:**
```bash
cd ~/Documents/Dev/voiceaiapp/VoiceAIApp/server && npm start
```

**Open in Xcode:**
```bash
open ~/Documents/Dev/voiceaiapp/VoiceAIApp/ios/VoiceAIApp.xcworkspace
```

**Check if server is running:**
```bash
curl http://192.168.1.89:3001/health
```
Should return: `{"status":"ok"}`