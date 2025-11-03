/**
 * Google OAuth Configuration Template
 *
 * SETUP INSTRUCTIONS:
 * 1. Copy this file to google.js: cp google.example.js google.js
 * 2. Go to https://console.cloud.google.com/
 * 3. Select your project (or create one)
 * 4. Go to "APIs & Services" → "Credentials"
 * 5. Create TWO OAuth 2.0 Client IDs:
 *    - Web Client ID (Web application type)
 *    - iOS Client ID (iOS application type with your Bundle ID)
 * 6. Replace the placeholders below with your actual Client IDs
 */

export const GOOGLE_WEB_CLIENT_ID = 'YOUR_WEB_CLIENT_ID_HERE.apps.googleusercontent.com';
export const GOOGLE_IOS_CLIENT_ID = 'YOUR_IOS_CLIENT_ID_HERE.apps.googleusercontent.com';

// Note: Both Client IDs are required for Google Sign-In to work properly
// The Web Client ID is used for authentication
// The iOS Client ID is used for native iOS integration
