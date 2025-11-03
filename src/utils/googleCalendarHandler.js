import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { Alert } from 'react-native';
import axios from 'axios';

/**
 * Google Calendar Handler for AI Agent Tool Calls
 * Handles calendar event creation in Google Calendar from voice commands
 */

class GoogleCalendarHandler {
  constructor() {
    this.isSignedIn = false;
    this.accessToken = null;
    this.configured = false;
  }

  /**
   * Configure Google Sign-In
   * You need to provide your Google OAuth Client ID from Google Cloud Console
   */
  async configure(webClientId, iosClientId) {
    if (this.configured) {
      console.log('✅ Google Sign-In already configured');
      return;
    }

    try {
      console.log('⚙️ Configuring Google Sign-In...');

      GoogleSignin.configure({
        webClientId: webClientId, // From Google Cloud Console
        iosClientId: iosClientId, // iOS Client ID from Google Cloud Console
        scopes: ['https://www.googleapis.com/auth/calendar'], // Calendar scope
        offlineAccess: true,
      });

      this.configured = true;
      console.log('✅ Google Sign-In configured');
    } catch (error) {
      console.error('❌ Error configuring Google Sign-In:', error);
      throw error;
    }
  }

  /**
   * Sign in to Google and get calendar access
   */
  async signIn() {
    try {
      console.log('🔐 Signing in to Google...');

      // Check if user previously signed in (synchronous method)
      const hasPreviousSignIn = GoogleSignin.hasPreviousSignIn();

      if (hasPreviousSignIn) {
        console.log('✅ Already signed in, signing in silently...');
        const userInfo = await GoogleSignin.signInSilently();
        const tokens = await GoogleSignin.getTokens();
        this.accessToken = tokens.accessToken;
        this.isSignedIn = true;
        return userInfo;
      }

      // Perform sign-in
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      const tokens = await GoogleSignin.getTokens();

      this.accessToken = tokens.accessToken;
      this.isSignedIn = true;

      console.log('✅ Signed in to Google:', userInfo?.user?.email || userInfo?.email || 'User');
      return userInfo;
    } catch (error) {
      console.error('❌ Error signing in to Google:', error);
      throw error;
    }
  }

  /**
   * Check if user is signed in and refresh token if needed
   */
  async ensureSignedIn() {
    if (!this.configured) {
      throw new Error('Google Sign-In not configured. Please call configure() first.');
    }

    const hasPreviousSignIn = GoogleSignin.hasPreviousSignIn();

    if (!hasPreviousSignIn) {
      await this.signIn();
    } else {
      // Refresh tokens to ensure they're valid
      const tokens = await GoogleSignin.getTokens();
      this.accessToken = tokens.accessToken;
      this.isSignedIn = true;
    }
  }

  /**
   * Parse date string to RFC3339 format (required by Google Calendar API)
   * Converts ISO 8601 to the format Google Calendar expects
   */
  parseDate(dateString) {
    try {
      const date = new Date(dateString);

      if (isNaN(date.getTime())) {
        console.warn('⚠️ Could not parse date, using default');
        const fallback = new Date();
        fallback.setHours(fallback.getHours() + 1);
        return fallback.toISOString();
      }

      return date.toISOString();
    } catch (error) {
      console.error('❌ Error parsing date:', error);
      const fallback = new Date();
      fallback.setHours(fallback.getHours() + 1);
      return fallback.toISOString();
    }
  }

  /**
   * Add event to Google Calendar
   * This is called when the AI agent invokes the calendar tool
   */
  async addEvent({ title, startDate, endDate, notes, location }) {
    try {
      console.log('📅 Adding Google Calendar event:', { title, startDate, endDate, notes, location });

      // Ensure user is signed in
      await this.ensureSignedIn();

      if (!this.accessToken) {
        throw new Error('No access token available. Please sign in first.');
      }

      // Parse dates
      const start = this.parseDate(startDate);
      const end = endDate ? this.parseDate(endDate) : (() => {
        // Default to 1 hour after start if no end date
        const defaultEnd = new Date(start);
        defaultEnd.setHours(defaultEnd.getHours() + 1);
        return defaultEnd.toISOString();
      })();

      // Create the event payload for Google Calendar API
      const eventPayload = {
        summary: title || 'New Event',
        description: notes || '',
        location: location || '',
        start: {
          dateTime: start,
          timeZone: 'America/Los_Angeles', // You might want to make this dynamic
        },
        end: {
          dateTime: end,
          timeZone: 'America/Los_Angeles',
        },
      };

      console.log('📅 Creating event with payload:', eventPayload);

      // Make API call to Google Calendar
      const response = await axios.post(
        'https://www.googleapis.com/calendar/v3/calendars/primary/events',
        eventPayload,
        {
          headers: {
            'Authorization': `Bearer ${this.accessToken}`,
            'Content-Type': 'application/json',
          },
        }
      );

      console.log('✅ Google Calendar event created:', response.data.id);

      // Show confirmation to user
      Alert.alert(
        'Event Added to Google Calendar',
        `"${title}" has been added to your Google Calendar`,
        [{ text: 'OK' }]
      );

      return {
        success: true,
        eventId: response.data.id,
        htmlLink: response.data.htmlLink,
        message: `Successfully added "${title}" to your Google Calendar`,
      };
    } catch (error) {
      console.error('❌ Error adding Google Calendar event:', error);

      // Handle specific errors
      let errorMessage = error.message;

      if (error.response) {
        errorMessage = error.response.data?.error?.message || error.message;
        console.error('API Error:', error.response.data);
      }

      Alert.alert(
        'Google Calendar Error',
        `Could not add event: ${errorMessage}`,
        [{ text: 'OK' }]
      );

      return {
        success: false,
        error: errorMessage,
      };
    }
  }

  /**
   * Handle tool call from ElevenLabs agent
   * This is the main entry point for agent tool invocations
   */
  async handleToolCall(toolName, parameters) {
    console.log('🔧 Tool call received:', toolName, parameters);

    switch (toolName) {
      case 'add_calendar_event':
      case 'addCalendarEvent':
      case 'create_calendar_event':
        return await this.addEvent(parameters);

      default:
        console.warn('⚠️ Unknown tool:', toolName);
        return {
          success: false,
          error: `Unknown tool: ${toolName}`,
        };
    }
  }

  /**
   * Sign out from Google
   */
  async signOut() {
    try {
      await GoogleSignin.signOut();
      this.isSignedIn = false;
      this.accessToken = null;
      console.log('✅ Signed out from Google');
    } catch (error) {
      console.error('❌ Error signing out:', error);
    }
  }
}

export default new GoogleCalendarHandler();
