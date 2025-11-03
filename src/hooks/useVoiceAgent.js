import { useState, useRef, useCallback, useEffect } from 'react';
import { Alert, Platform } from 'react-native';
import { mediaDevices, RTCPeerConnection } from 'react-native-webrtc';
import AudioQueue from '../utils/AudioQueue';
import AudioRecorder from '../utils/AudioRecorder';

export function useVoiceAgent() {
  const [state, setState] = useState({
    isConnected: false,
    isListening: false,
    isSpeaking: false,
    error: null,
    messages: [],
    remoteStream: null,
  });

  const wsRef = useRef(null);
  const pcRef = useRef(null);
  const localStreamRef = useRef(null);
  const remoteStreamRef = useRef(null);
  const audioContextRef = useRef(null);
  const audioProcessorRef = useRef(null);

  useEffect(() => {
    // Initialize audio queue
    console.log('🎵 Initializing AudioQueue...');
    console.log('AudioQueue module:', AudioQueue);
    AudioQueue.init();
    console.log('AudioQueue initialized');

    // Initialize audio recorder
    console.log('🎙️ Initializing AudioRecorder...');
    AudioRecorder.init();
    console.log('AudioRecorder initialized');

    // Test AudioQueue is working
    console.log('Testing AudioQueue with dummy data...');
    try {
      // Don't actually add test audio, just verify the method exists
      console.log('AudioQueue.addAudio type:', typeof AudioQueue.addAudio);
      console.log('AudioQueue.processChunks type:', typeof AudioQueue.processChunks);
    } catch (e) {
      console.error('Error testing AudioQueue:', e);
    }
  }, []);

  const connect = useCallback(async () => {
    try {
      console.log('🎤 Starting connection...');
      
      // Get signed URL from backend
      const API_URL = 'http://192.168.1.89:3001';
      console.log('📡 Fetching signed URL from:', API_URL);
      
      const response = await fetch(`${API_URL}/api/elevenlabs/signed-url`);
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to get signed URL');
      }
      
      const { signedUrl } = await response.json();
      console.log('✅ Got signed URL');

      // Get microphone access
      console.log('🎙️ Requesting microphone access...');
      const stream = await mediaDevices.getUserMedia({
        audio: true,
        video: false,
      });
      localStreamRef.current = stream;
      console.log('✅ Got microphone access');

      // Create WebRTC peer connection
      const pc = new RTCPeerConnection({
        iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
      });
      pcRef.current = pc;

      // Add audio track
      console.log('🎵 Adding local audio tracks:', stream.getTracks().length);
      stream.getTracks().forEach(track => {
        console.log('Adding track:', track.kind, track.enabled);
        console.log('Track readyState:', track.readyState);
        console.log('Track muted:', track.muted);

        // Monitor audio levels to verify microphone is working
        track.onended = () => console.log('⚠️ Audio track ended');
        track.onmute = () => console.log('🔇 Audio track muted');
        track.onunmute = () => console.log('🔊 Audio track unmuted');

        pc.addTrack(track, stream);
      });

      // Log all senders to verify audio is being transmitted
      console.log('📡 RTC Senders:', pc.getSenders().map(s => ({
        track: s.track?.kind,
        enabled: s.track?.enabled,
        readyState: s.track?.readyState
      })));

      // Log connection state changes
      pc.onconnectionstatechange = () => {
        console.log('🔗 Connection state:', pc.connectionState);
        if (pc.connectionState === 'connected') {
          console.log('✅ WebRTC peer connection established!');
          // Log stats when connected
          pc.getSenders().forEach((sender, i) => {
            console.log(`Sender ${i}:`, {
              kind: sender.track?.kind,
              enabled: sender.track?.enabled,
              muted: sender.track?.muted,
              readyState: sender.track?.readyState
            });
          });
        } else if (pc.connectionState === 'failed') {
          console.error('❌ WebRTC peer connection failed!');
        }
      };

      pc.oniceconnectionstatechange = () => {
        console.log('🧊 ICE connection state:', pc.iceConnectionState);
        if (pc.iceConnectionState === 'connected' || pc.iceConnectionState === 'completed') {
          console.log('✅ ICE connection established!');
        } else if (pc.iceConnectionState === 'failed') {
          console.error('❌ ICE connection failed!');
        }
      };

      // Connect to ElevenLabs WebSocket
      console.log('🔌 Connecting to WebSocket...');
      const ws = new WebSocket(signedUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        console.log('✅ WebSocket connected');
        setState(prev => ({ ...prev, isConnected: true, error: null }));
      };

      ws.onmessage = async (event) => {
        console.log('📨 Received message:', event.data);
        try {
          const message = JSON.parse(event.data);
          console.log('Message type:', message.type);
          console.log('Has audio_event:', !!message.audio_event);
          console.log('Full message keys:', Object.keys(message));

          if (message.type === 'conversation_initiation_metadata') {
            console.log('🎯 Conversation initiated');
            console.log('Audio formats - User input:', message.conversation_initiation_metadata_event?.user_input_audio_format);
            console.log('Audio formats - Agent output:', message.conversation_initiation_metadata_event?.agent_output_audio_format);

            // IMPORTANT: ElevenLabs Conversational AI expects audio via WebRTC, not WebSocket
            // The microphone audio is already being transmitted via the WebRTC peer connection
            // We need to wait for the server_answer to complete the WebRTC setup
            console.log('⚠️ Waiting for WebRTC connection to establish...');
            console.log('⚠️ Microphone audio will transmit once peer connection is established');
          } else if (message.type === 'server_answer') {
            console.log('📥 Received server answer');
            console.log('SDP:', message.sdp);
            await pc.setRemoteDescription({
              type: 'answer',
              sdp: message.sdp,
            });
            console.log('✅ Remote description set');
          } else if (message.type === 'mode_change') {
            console.log('🔄 Mode changed:', message.mode);
            setState(prev => ({
              ...prev,
              isListening: message.mode === 'listening',
              isSpeaking: message.mode === 'speaking',
            }));
          } else if (message.type === 'agent_response') {
            console.log('🤖 Agent response:', message.agent_response_event?.agent_response);
            setState(prev => ({
              ...prev,
              isSpeaking: true,
            }));
          } else if (message.type === 'audio' && message.audio_event) {
            console.log('🔊 Received audio data, playing...');
            const audioBase64 = message.audio_event.audio_base_64;
            console.log('Audio base64 length:', audioBase64?.length);
            console.log('AudioQueue object:', AudioQueue);
            console.log('AudioQueue.addAudio:', typeof AudioQueue.addAudio);
            if (audioBase64) {
              try {
                console.log('Calling AudioQueue.addAudio...');
                AudioQueue.addAudio(audioBase64);
                console.log('AudioQueue.addAudio called successfully');
              } catch (error) {
                console.error('Error calling AudioQueue.addAudio:', error);
              }
            } else {
              console.log('No audio base64 data in message');
            }
          } else if (message.type !== 'ping') {
            // Log any message types we're not explicitly handling (except ping)
            console.log('⚠️ Unhandled message type:', message.type);
            console.log('Message content:', JSON.stringify(message).substring(0, 200));
          }
        } catch (err) {
          console.error('Error processing message:', err);
        }
      };

      ws.onerror = (error) => {
        console.error('❌ WebSocket error:', error);
        setState(prev => ({ ...prev, error: 'WebSocket connection error' }));
      };

      ws.onclose = () => {
        console.log('🔌 WebSocket closed');
        setState(prev => ({ ...prev, isConnected: false }));
      };

      // Handle ICE candidates
      pc.onicecandidate = (event) => {
        if (event.candidate) {
          console.log('🧊 ICE candidate:', event.candidate.candidate);
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({
              type: 'ice_candidate',
              candidate: event.candidate.toJSON(),
            }));
          }
        } else {
          console.log('🧊 ICE gathering complete');
        }
      };

      // Handle incoming audio
      pc.ontrack = (event) => {
        console.log('🔊 Received audio track:', event);
        console.log('Track kind:', event.track.kind);
        console.log('Track enabled:', event.track.enabled);
        console.log('Track muted:', event.track.muted);
        console.log('Streams:', event.streams);
        
        if (event.streams && event.streams[0]) {
          remoteStreamRef.current = event.streams[0];
          console.log('✅ Remote audio stream stored');
          console.log('Stream active:', event.streams[0].active);
          console.log('Stream tracks:', event.streams[0].getTracks().length);
          
          // Update state with remote stream for playback
          setState(prev => ({
            ...prev,
            remoteStream: event.streams[0],
          }));
        }
      };

      console.log('✅ Connection setup complete');

    } catch (error) {
      console.error('❌ Connection error:', error);
      setState(prev => ({ ...prev, error: error.message }));
      Alert.alert('Connection Error', error.message);
    }
  }, []);

  const disconnect = useCallback(async () => {
    console.log('🔌 Disconnecting...');

    // Stop audio recording
    await AudioRecorder.stopRecording();

    // Clear audio queue
    AudioQueue.clear();

    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }

    if (pcRef.current) {
      pcRef.current.close();
      pcRef.current = null;
    }

    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(track => track.stop());
      localStreamRef.current = null;
    }

    setState({
      isConnected: false,
      isListening: false,
      isSpeaking: false,
      error: null,
      messages: [],
      remoteStream: null,
    });
  }, []);

  const sendContext = useCallback((context) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({
        type: 'context_update',
        context: context,
      }));
    }
  }, []);

  return {
    ...state,
    connect,
    disconnect,
    sendContext,
  };
}