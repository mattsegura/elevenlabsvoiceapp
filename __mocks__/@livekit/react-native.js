// Mock for @livekit/react-native
export const LiveKitRoom = jest.fn();
export const useRoom = jest.fn(() => ({}));
export const useTracks = jest.fn(() => []);

export default {
  LiveKitRoom,
  useRoom,
  useTracks,
};
