import { mediaDevices, RTCPeerConnection, RTCSessionDescription, RTCIceCandidate } from 'react-native-webrtc';

// Polyfill navigator.mediaDevices for React Native
if (typeof global.navigator === 'undefined') {
  global.navigator = {};
}

if (typeof global.navigator.mediaDevices === 'undefined') {
  global.navigator.mediaDevices = mediaDevices;
}

// Polyfill RTCPeerConnection
if (typeof global.RTCPeerConnection === 'undefined') {
  global.RTCPeerConnection = RTCPeerConnection;
}

if (typeof global.RTCSessionDescription === 'undefined') {
  global.RTCSessionDescription = RTCSessionDescription;
}

if (typeof global.RTCIceCandidate === 'undefined') {
  global.RTCIceCandidate = RTCIceCandidate;
}

export default {
  mediaDevices,
  RTCPeerConnection,
  RTCSessionDescription,
  RTCIceCandidate,
};