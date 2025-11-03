// New hook using Official ElevenLabs React Native SDK
import { useConversation } from '@elevenlabs/react-native';
import { useCallback } from 'react';
import googleCalendarHandler from '../utils/googleCalendarHandler';

const AGENT_ID = 'your_elevenlabs_agent_id_here';

export function useVoiceAgentSDK() {
  console.log('🔧 useVoiceAgentSDK: Setting up conversation with onToolCall handler');

  const conversation = useConversation({
    // Register client tools
    clientTools: {
      add_calendar_event: async (parameters) => {
        console.log('🔧🔧🔧 add_calendar_event called!!!', parameters);
        try {
          const result = await googleCalendarHandler.handleToolCall('add_calendar_event', parameters);
          console.log('✅ Tool execution result:', result);
          return result;
        } catch (error) {
          console.error('❌ Error executing tool:', error);
          return {
            success: false,
            error: error.message,
          };
        }
      },
    },
    onConnect: ({ conversationId }) => {
      console.log(`✅ Connected to conversation: ${conversationId}`);
    },
    onDisconnect: () => {
      console.log('🔌 Disconnected from conversation');
    },
    onMessage: (message) => {
      console.log('📨 Message received:', message);
    },
    onError: (error) => {
      console.error('❌ Error:', error);
    },
    onModeChange: ({ mode }) => {
      console.log(`🔄 Mode changed to: ${mode}`);
    },
  });

  const connect = useCallback(async () => {
    try {
      console.log('🎤 Starting conversation...');
      await conversation.startSession({
        agentId: AGENT_ID,
      });
      console.log('✅ Session started!');
    } catch (error) {
      console.error('❌ Failed to start session:', error);
      throw error;
    }
  }, [conversation]);

  const disconnect = useCallback(async () => {
    try {
      console.log('🔌 Ending conversation...');
      await conversation.endSession();
      console.log('✅ Session ended');
    } catch (error) {
      console.error('❌ Failed to end session:', error);
    }
  }, [conversation]);

  return {
    connect,
    disconnect,
    isConnected: conversation.status === 'connected',
    isSpeaking: conversation.isSpeaking,
    canSendFeedback: conversation.canSendFeedback,
    sendFeedback: conversation.sendFeedback,
    sendUserMessage: conversation.sendUserMessage,
    status: conversation.status,
  };
}
