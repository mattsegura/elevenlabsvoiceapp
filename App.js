import React, { useEffect } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Platform,
} from 'react-native';
import { ElevenLabsProvider } from '@elevenlabs/react-native';
import { VoiceAgentButton } from './src/components/VoiceAgentButton';
import googleCalendarHandler from './src/utils/googleCalendarHandler';
import { GOOGLE_WEB_CLIENT_ID, GOOGLE_IOS_CLIENT_ID } from './src/config/google';

function App() {
  // Configure Google Sign-In on app start
  useEffect(() => {
    const configureGoogle = async () => {
      try {
        await googleCalendarHandler.configure(GOOGLE_WEB_CLIENT_ID, GOOGLE_IOS_CLIENT_ID);
      } catch (error) {
        console.error('Failed to configure Google Sign-In:', error);
      }
    };

    configureGoogle();
  }, []);
  return (
    <ElevenLabsProvider>
      <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0f0f1e" />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerGradient}>
            <Text style={styles.title}>Voice AI</Text>
            <Text style={styles.subtitle}>
              Powered by ElevenLabs
            </Text>
          </View>
        </View>

        <View style={styles.mainContent}>
          <VoiceAgentButton />
        </View>

        <View style={styles.features}>
          <Text style={styles.featuresTitle}>Capabilities</Text>
          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>💬</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Natural Conversations</Text>
              <Text style={styles.featureDescription}>Have fluid, natural conversations with AI</Text>
            </View>
          </View>
          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>🎯</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Task Assistance</Text>
              <Text style={styles.featureDescription}>Get help with various tasks and questions</Text>
            </View>
          </View>
          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>⚡</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Real-time Response</Text>
              <Text style={styles.featureDescription}>Instant voice responses powered by AI</Text>
            </View>
          </View>
          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>🔒</Text>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Secure & Private</Text>
              <Text style={styles.featureDescription}>Your conversations are secure and private</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
    </ElevenLabsProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f1e',
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 40,
    alignItems: 'center',
  },
  headerGradient: {
    alignItems: 'center',
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 14,
    color: '#a0a0c0',
    fontWeight: '500',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 20,
    minHeight: 300,
  },
  features: {
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  featuresTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 20,
    paddingLeft: 4,
  },
  featureCard: {
    flexDirection: 'row',
    backgroundColor: '#1a1a2e',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#2a2a3e',
  },
  featureIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#a0a0c0',
    lineHeight: 20,
  },
});

export default App;