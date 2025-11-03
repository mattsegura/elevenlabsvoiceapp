import React, { useEffect } from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  Animated,
  Alert
} from 'react-native';
import { useVoiceAgentSDK } from '../hooks/useVoiceAgentSDK';
import { requestMicrophonePermission, checkMicrophonePermission } from '../utils/permissions';

export function VoiceAgentButton() {
  const {
    isConnected,
    isSpeaking,
    status,
    connect,
    disconnect
  } = useVoiceAgentSDK();

  // Derive isListening from status (SDK uses 'listening' mode)
  const isListening = status === 'listening';
  const error = null; // SDK handles errors internally via onError callback

  // Animation values
  const pulseAnim = React.useRef(new Animated.Value(1)).current;
  const rotateAnim = React.useRef(new Animated.Value(0)).current;
  const glowAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Pulse animation when listening
    if (isListening) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.15,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isListening, pulseAnim]);

  useEffect(() => {
    // Glow animation when speaking
    if (isSpeaking) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(glowAnim, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      glowAnim.setValue(0);
    }
  }, [isSpeaking, glowAnim]);

  const handlePress = async () => {
    console.log('🔘 Button pressed! isConnected:', isConnected);
    Alert.alert('Button Pressed', 'Testing button functionality');
    
    if (isConnected) {
      console.log('Disconnecting...');
      disconnect();
    } else {
      console.log('Connecting...');
      // Check and request permissions first
      const hasPermission = await checkMicrophonePermission();
      console.log('Has microphone permission:', hasPermission);
      
      if (!hasPermission) {
        const granted = await requestMicrophonePermission();
        console.log('Permission granted:', granted);
        if (!granted) {
          Alert.alert(
            'Permission Required',
            'Microphone permission is required for voice conversations.',
            [{ text: 'OK' }]
          );
          return;
        }
      }
      console.log('Calling connect()...');
      connect();
    }
  };

  const getButtonStyle = () => {
    const buttonStyles = [styles.button];
    if (isConnected) buttonStyles.push(styles.buttonConnected);
    if (isListening) buttonStyles.push(styles.buttonListening);
    if (isSpeaking) buttonStyles.push(styles.buttonSpeaking);
    return buttonStyles;
  };

  const getStatusText = () => {
    if (!isConnected) return 'Tap to Start';
    if (isListening) return 'Listening...';
    if (isSpeaking) return 'Speaking...';
    return 'Connected';
  };

  const getStatusColor = () => {
    if (!isConnected) return '#a0a0c0';
    if (isListening) return '#4ECDC4';
    if (isSpeaking) return '#FF6B6B';
    return '#95E1D3';
  };

  const getButtonEmoji = () => {
    if (!isConnected) return '🎙️';
    if (isListening) return '👂';
    if (isSpeaking) return '🗣️';
    return '✨';
  };

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.8],
  });

  return (
    <View style={styles.container}>
      <View style={styles.buttonContainer}>
        {/* Outer glow rings */}
        {(isListening || isSpeaking) && (
          <>
            <Animated.View
              style={[
                styles.glowRing,
                styles.glowRingOuter,
                {
                  opacity: glowOpacity,
                  transform: [{ scale: pulseAnim }],
                  borderColor: isListening ? '#4ECDC4' : '#FF6B6B',
                },
              ]}
            />
            <Animated.View
              style={[
                styles.glowRing,
                styles.glowRingMiddle,
                {
                  opacity: glowOpacity,
                  transform: [{ scale: pulseAnim }],
                  borderColor: isListening ? '#4ECDC4' : '#FF6B6B',
                },
              ]}
            />
          </>
        )}

        {/* Main button */}
        <Animated.View
          style={[
            styles.buttonWrapper,
            {
              transform: [{ scale: pulseAnim }],
            },
          ]}
        >
          <TouchableOpacity
            style={getButtonStyle()}
            onPress={handlePress}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>
              {getButtonEmoji()}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* Status indicator */}
      <View style={styles.statusContainer}>
        <View style={[styles.statusDot, { backgroundColor: getStatusColor() }]} />
        <Text style={[styles.statusText, { color: getStatusColor() }]}>
          {getStatusText()}
        </Text>
      </View>

      {/* Instructions */}
      <View style={styles.instructions}>
        <Text style={styles.instructionText}>
          {isConnected
            ? 'Speak naturally and I\'ll assist you'
            : 'Press the button to start a conversation'
          }
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
  },
  buttonContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  glowRing: {
    position: 'absolute',
    borderRadius: 100,
    borderWidth: 2,
  },
  glowRingOuter: {
    width: 180,
    height: 180,
  },
  glowRingMiddle: {
    width: 150,
    height: 150,
  },
  buttonWrapper: {
    shadowColor: '#4ECDC4',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
  },
  button: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#1a1a2e',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#2a2a3e',
  },
  buttonConnected: {
    backgroundColor: '#16213e',
    borderColor: '#95E1D3',
  },
  buttonListening: {
    backgroundColor: '#0f4c75',
    borderColor: '#4ECDC4',
    shadowColor: '#4ECDC4',
  },
  buttonSpeaking: {
    backgroundColor: '#5a1a1a',
    borderColor: '#FF6B6B',
    shadowColor: '#FF6B6B',
  },
  buttonText: {
    fontSize: 56,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  errorContainer: {
    backgroundColor: '#3a1a1a',
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#5a2a2a',
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 14,
    textAlign: 'center',
  },
  instructions: {
    marginTop: 8,
    paddingHorizontal: 40,
    maxWidth: 320,
  },
  instructionText: {
    fontSize: 15,
    color: '#8a8aa0',
    textAlign: 'center',
    lineHeight: 22,
  },
});