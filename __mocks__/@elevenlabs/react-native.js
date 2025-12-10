// Mock for @elevenlabs/react-native
import React from 'react';

export const ElevenLabsProvider = ({ children }) => {
  return React.createElement('View', null, children);
};

export const useConversation = () => ({
  startSession: jest.fn(),
  endSession: jest.fn(),
  status: 'disconnected',
});

export default {
  ElevenLabsProvider,
  useConversation,
};
