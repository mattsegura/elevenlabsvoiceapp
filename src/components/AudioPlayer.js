import React, { useEffect, useRef } from 'react';
import { View } from 'react-native';
import { RTCView } from 'react-native-webrtc';

export function AudioPlayer({ stream }) {
  if (!stream) {
    return null;
  }

  return (
    <View style={{ width: 0, height: 0, opacity: 0 }}>
      <RTCView
        streamURL={stream.toURL()}
        style={{ width: 1, height: 1 }}
        objectFit="cover"
        mirror={false}
      />
    </View>
  );
}