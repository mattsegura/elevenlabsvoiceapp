# Calendar Integration Setup Guide

Your Voice AI app now has calendar integration! Here's how to complete the setup.

## What's Been Done

1. ✅ Installed `react-native-calendar-events` package
2. ✅ Created calendar handler utility ([src/utils/calendarHandler.js](src/utils/calendarHandler.js))
3. ✅ Updated SDK hook to handle tool calls ([src/hooks/useVoiceAgentSDK.js](src/hooks/useVoiceAgentSDK.js))
4. ✅ Added calendar permission to Info.plist
5. ✅ Linked iOS native dependencies

## What You Need to Do

### Configure the ElevenLabs Agent Tool

You need to add a custom tool to your ElevenLabs agent. Here's how:

1. **Go to ElevenLabs Dashboard**
   - Visit https://elevenlabs.io/app/conversational-ai
   - Find your agent: `agent_8601k8ptwpdze09vwamq1t832e22`

2. **Add a New Tool**
   - Click on "Tools" or "Functions" section
   - Click "Add Tool" or "Add Function"

3. **Configure the Tool**

   **Tool Name:** `add_calendar_event`

   **Description:**
   ```
   Adds an event to the user's calendar. Use this when the user asks to schedule something, create a reminder, or add an event to their calendar.
   ```

   **Parameters Schema (JSON):**
   ```json
   {
     "type": "object",
     "properties": {
       "title": {
         "type": "string",
         "description": "The title/name of the calendar event"
       },
       "startDate": {
         "type": "string",
         "description": "The start date and time in ISO 8601 format (e.g., 2024-01-15T14:00:00Z)"
       },
       "endDate": {
         "type": "string",
         "description": "The end date and time in ISO 8601 format. Optional - defaults to 1 hour after start"
       },
       "notes": {
         "type": "string",
         "description": "Additional notes or description for the event. Optional."
       },
       "location": {
         "type": "string",
         "description": "Location of the event. Optional."
       }
     },
     "required": ["title", "startDate"]
   }
   ```

4. **Update Agent Prompt** (Optional but Recommended)

   Add this to your agent's system prompt:
   ```
   You have access to the user's calendar. When they ask you to add an event, schedule something,
   or create a reminder, use the add_calendar_event tool. Always confirm the details with the user
   before adding the event. Parse dates naturally from user input (e.g., "tomorrow at 3pm",
   "next Monday", "in 2 hours").
   ```

## How It Works

1. **User speaks:** "Hey, add a meeting with John tomorrow at 3pm"

2. **Agent processes:** The AI understands the request and extracts:
   - Title: "Meeting with John"
   - Date: Tomorrow at 3pm (converted to ISO format)

3. **Agent calls tool:** ElevenLabs invokes `add_calendar_event` with parameters

4. **App handles it:**
   - Your app receives the tool call via `onToolCall`
   - Calendar handler requests permissions (if needed)
   - Event is created in the native calendar
   - User sees confirmation alert

5. **Agent responds:** "I've added the meeting with John to your calendar for tomorrow at 3pm"

## Testing

1. Rebuild your app (the current build should include all changes)
2. Launch the app
3. Tap the voice button to connect
4. Try saying:
   - "Add a dentist appointment tomorrow at 2pm"
   - "Schedule a team meeting next Monday at 10am"
   - "Remind me to call mom in 2 hours"
   - "Create a calendar event called 'Gym' for 6pm today"

## Troubleshooting

### Calendar Permission Issues
- The app will automatically request calendar permissions the first time you add an event
- If denied, go to Settings > Privacy > Calendars > VoiceAIApp to enable

### Tool Not Working
- Check the ElevenLabs dashboard to ensure the tool is properly configured
- Look at console logs for tool call messages (🔧 emoji)
- Verify the tool name matches exactly: `add_calendar_event`

### Date Parsing Issues
- The AI should convert natural language dates to ISO format
- If dates are incorrect, you may need to improve the agent's prompt
- The calendar handler has fallback logic (defaults to 1 hour from now)

## Extending the Calendar Integration

You can easily add more calendar features by updating [src/utils/calendarHandler.js](src/utils/calendarHandler.js):

- **List events:** Add `listEvents()` method and expose it as a tool
- **Delete events:** Add `deleteEvent(eventId)` method
- **Update events:** Add `updateEvent(eventId, updates)` method
- **Check availability:** Query calendar for free time slots

Just add the new methods to the `handleToolCall()` switch statement and configure corresponding tools in the ElevenLabs dashboard.

## Next Steps

After configuring the tool in the ElevenLabs dashboard, test it out! The app is already set up to handle the calendar integration - you just need to enable the tool on the agent side.
