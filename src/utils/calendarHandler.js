import RNCalendarEvents from 'react-native-calendar-events';
import { Platform, Alert } from 'react-native';

/**
 * Calendar Handler for AI Agent Tool Calls
 * Handles calendar event creation from voice commands
 */

class CalendarHandler {
  constructor() {
    this.hasPermission = false;
  }

  /**
   * Request calendar permissions
   */
  async requestPermissions() {
    try {
      console.log('📅 Requesting calendar permissions...');
      const status = await RNCalendarEvents.requestPermissions();

      if (Platform.OS === 'ios') {
        this.hasPermission = status === 'authorized';
      } else {
        this.hasPermission = status === 'authorized';
      }

      console.log('📅 Calendar permission status:', status);
      return this.hasPermission;
    } catch (error) {
      console.error('❌ Error requesting calendar permissions:', error);
      return false;
    }
  }

  /**
   * Check if we have calendar permissions
   */
  async checkPermissions() {
    try {
      const status = await RNCalendarEvents.checkPermissions();
      this.hasPermission = status === 'authorized';
      return this.hasPermission;
    } catch (error) {
      console.error('❌ Error checking calendar permissions:', error);
      return false;
    }
  }

  /**
   * Parse date string to ISO format
   * Handles various date formats from the AI
   */
  parseDate(dateString) {
    try {
      // If it's already a valid ISO date
      const date = new Date(dateString);
      if (!isNaN(date.getTime())) {
        return date.toISOString();
      }

      // If parsing failed, return current date + 1 hour as fallback
      console.warn('⚠️ Could not parse date, using default');
      const fallback = new Date();
      fallback.setHours(fallback.getHours() + 1);
      return fallback.toISOString();
    } catch (error) {
      console.error('❌ Error parsing date:', error);
      const fallback = new Date();
      fallback.setHours(fallback.getHours() + 1);
      return fallback.toISOString();
    }
  }

  /**
   * Add event to calendar
   * This is called when the AI agent invokes the calendar tool
   */
  async addEvent({ title, startDate, endDate, notes, location }) {
    try {
      console.log('📅 Adding calendar event:', { title, startDate, endDate, notes, location });

      // Check/request permissions
      const hasPermission = await this.checkPermissions();
      if (!hasPermission) {
        const granted = await this.requestPermissions();
        if (!granted) {
          throw new Error('Calendar permission not granted');
        }
      }

      // Parse dates
      const start = this.parseDate(startDate);
      const end = endDate ? this.parseDate(endDate) : (() => {
        // Default to 1 hour after start if no end date
        const defaultEnd = new Date(start);
        defaultEnd.setHours(defaultEnd.getHours() + 1);
        return defaultEnd.toISOString();
      })();

      // Create the event
      const eventConfig = {
        title: title || 'New Event',
        startDate: start,
        endDate: end,
        notes: notes || '',
        location: location || '',
      };

      console.log('📅 Creating event with config:', eventConfig);

      const eventId = await RNCalendarEvents.saveEvent(eventConfig.title, eventConfig);

      console.log('✅ Calendar event created with ID:', eventId);

      // Show confirmation to user
      Alert.alert(
        'Event Added',
        `"${title}" has been added to your calendar`,
        [{ text: 'OK' }]
      );

      return {
        success: true,
        eventId: eventId,
        message: `Successfully added "${title}" to your calendar`,
      };
    } catch (error) {
      console.error('❌ Error adding calendar event:', error);

      Alert.alert(
        'Calendar Error',
        `Could not add event: ${error.message}`,
        [{ text: 'OK' }]
      );

      return {
        success: false,
        error: error.message,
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
}

export default new CalendarHandler();
