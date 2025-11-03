// AudioRecorder using WebRTC MediaStream
// This uses the microphone stream from react-native-webrtc
import { Buffer } from 'buffer';

class AudioRecorder {
  constructor() {
    this.isRecording = false;
    this.onDataCallback = null;
    this.audioContext = null;
    this.mediaStreamSource = null;
    this.scriptProcessor = null;
  }

  async init() {
    console.log('🎙️ AudioRecorder initialized (WebRTC mode)');
  }

  async startRecording(mediaStream, onDataCallback) {
    if (this.isRecording) {
      console.log('⚠️ Already recording');
      return;
    }

    if (!mediaStream) {
      throw new Error('MediaStream is required');
    }

    this.onDataCallback = onDataCallback;
    console.log('🎙️ Starting audio recording from MediaStream...');

    try {
      // Note: We'll send audio data periodically
      // For now, we'll use a simpler approach with the existing WebRTC stream
      // The actual audio transmission will happen via the WebRTC data channel
      // or we can use ScriptProcessorNode if available

      this.isRecording = true;
      console.log('✅ Recording mode enabled');
      console.log('⚠️ Note: Audio transmission via WebRTC stream is already active');
      console.log('⚠️ For WebSocket transmission, we need to process the MediaStream');

    } catch (error) {
      console.error('❌ Error starting recording:', error);
      this.isRecording = false;
      throw error;
    }
  }

  async stopRecording() {
    if (!this.isRecording) {
      return;
    }

    console.log('🛑 Stopping recording...');

    if (this.scriptProcessor) {
      this.scriptProcessor.disconnect();
      this.scriptProcessor = null;
    }

    if (this.mediaStreamSource) {
      this.mediaStreamSource.disconnect();
      this.mediaStreamSource = null;
    }

    this.isRecording = false;
    this.onDataCallback = null;
    console.log('✅ Recording stopped');
  }

  clear() {
    this.stopRecording();
  }
}

export default new AudioRecorder();
