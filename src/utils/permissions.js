import { Platform, PermissionsAndroid } from 'react-native';

export const requestMicrophonePermission = async () => {
  try {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        {
          title: 'Microphone Permission',
          message: 'This app needs access to your microphone to enable voice conversations.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } else if (Platform.OS === 'ios') {
      // On iOS, permissions are requested automatically when accessing the microphone
      // The permission dialog will show when the conversation starts
      return true;
    }
    return true;
  } catch (err) {
    console.error('Permission error:', err);
    return false;
  }
};

export const checkMicrophonePermission = async () => {
  try {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO
      );
      return granted;
    } else if (Platform.OS === 'ios') {
      // On iOS, we'll let the system handle permission checks
      return true;
    }
    return true;
  } catch (err) {
    console.error('Permission check error:', err);
    return false;
  }
};