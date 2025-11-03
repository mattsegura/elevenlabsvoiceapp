import React, { useRef, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { WebView } from 'react-native-webview';

export function VoiceAgentWebView() {
  const webViewRef = useRef(null);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(null);
  const [key, setKey] = useState(0);

  const handleMessage = (event) => {
    try {
      const message = JSON.parse(event.nativeEvent.data);
      
      if (message.type === 'console') {
        const prefix = `[WebView ${message.level}]`;
        if (message.level === 'error') {
          console.error(prefix, message.message);
          setError(message.message);
        } else if (message.level === 'warn') {
          console.warn(prefix, message.message);
        } else {
          console.log(prefix, message.message);
        }
      } else {
        console.log('Message from WebView:', message);
      }
    } catch (err) {
      console.error('Error parsing message:', err);
    }
  };

  const injectedJavaScript = `
    (function() {
      const originalLog = console.log;
      const originalError = console.error;
      const originalWarn = console.warn;
      
      console.log = function(...args) {
        originalLog.apply(console, args);
        window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'console',
          level: 'log',
          message: args.join(' ')
        }));
      };
      
      console.error = function(...args) {
        originalError.apply(console, args);
        window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'console',
          level: 'error',
          message: args.join(' ')
        }));
      };
      
      console.warn = function(...args) {
        originalWarn.apply(console, args);
        window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'console',
          level: 'warn',
          message: args.join(' ')
        }));
      };
      
      window.onerror = function(msg, url, line, col, error) {
        window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({
          type: 'console',
          level: 'error',
          message: 'Error: ' + msg + ' at ' + url + ':' + line + ':' + col
        }));
        return false;
      };
    })();
    true;
  `;

  const sendMessage = (type, data = {}) => {
    if (webViewRef.current && isReady) {
      webViewRef.current.postMessage(JSON.stringify({ type, data }));
    }
  };

  const reloadWebView = () => {
    setKey(prevKey => prevKey + 1);
    setError(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.webViewContainer}>
        <WebView
          key={key}
          ref={webViewRef}
          source={{ uri: `http://192.168.1.89:3001?t=${Date.now()}` }}
          style={styles.webView}
          onMessage={handleMessage}
          onLoad={() => {
            console.log('WebView loaded successfully');
            setIsReady(true);
            setError(null);
          }}
          onError={(syntheticEvent) => {
            const { nativeEvent } = syntheticEvent;
            console.error('WebView error:', nativeEvent);
            setError(nativeEvent.description);
          }}
          onHttpError={(syntheticEvent) => {
            const { nativeEvent } = syntheticEvent;
            console.error('HTTP error:', nativeEvent.statusCode);
            setError(`HTTP Error: ${nativeEvent.statusCode}`);
          }}
          injectedJavaScript={injectedJavaScript}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          mediaPlaybackRequiresUserAction={false}
          allowsInlineMediaPlayback={true}
          startInLoadingState={true}
          mixedContentMode="always"
          cacheEnabled={false}
          incognito={true}
          allowsProtectedMedia={true}
        />
      </View>
      
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Error: {error}</Text>
          <TouchableOpacity onPress={reloadWebView} style={styles.retryButton}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      )}
      
      <View style={styles.info}>
        <Text style={styles.infoText}>
          The voice assistant is running in a web view above.
          Tap the button to start talking!
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webViewContainer: {
    flex: 1,
    backgroundColor: '#0f0f1e',
  },
  webView: {
    flex: 1,
    backgroundColor: '#0f0f1e',
  },
  errorContainer: {
    position: 'absolute',
    bottom: 100,
    left: 20,
    right: 20,
    backgroundColor: '#3a1a1a',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#5a2a2a',
  },
  errorText: {
    color: '#FF6B6B',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 10,
  },
  retryButton: {
    backgroundColor: '#5a2a2a',
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },
  retryText: {
    color: '#FF6B6B',
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '600',
  },
  info: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#1a1a2e',
    padding: 15,
    borderRadius: 10,
  },
  infoText: {
    color: '#8a8aa0',
    fontSize: 14,
    textAlign: 'center',
  },
});