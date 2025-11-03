import Sound from 'react-native-sound';
import RNFS from 'react-native-fs';
import { Buffer } from 'buffer';

class AudioQueue {
  constructor() {
    this.queue = [];
    this.isPlaying = false;
    this.currentSound = null;
    this.audioChunks = [];
    
    // Enable playback in silence mode
    Sound.setCategory('Playback');
  }

  async init() {
    console.log('🔊 AudioQueue initialized');
  }

  addAudio(base64Audio) {
    try {
      console.log('📦 addAudio called with', base64Audio.length, 'bytes');
      // Add to chunks array
      this.audioChunks.push(base64Audio);
      console.log(`📦 Added audio chunk, total chunks: ${this.audioChunks.length}`);

      // Process immediately if not currently playing
      // Removed the 5-chunk buffer requirement to reduce latency
      if (!this.isPlaying) {
        console.log('🎬 Triggering processChunks immediately...');
        this.processChunks();
      } else {
        console.log('⏳ Currently playing, chunk will be processed after current playback');
      }
    } catch (error) {
      console.error('❌ Error adding audio:', error);
    }
  }

  async processChunks() {
    if (this.audioChunks.length === 0) {
      console.log('⏭️ No chunks to process');
      return;
    }

    if (this.isPlaying) {
      console.log('⏸️ Already playing, waiting...');
      return;
    }

    this.isPlaying = true;

    try {
      // Combine all chunks
      const combinedBase64 = this.audioChunks.join('');
      this.audioChunks = [];

      console.log(`🎵 Processing ${combinedBase64.length} chars of base64 audio`);

      // Decode base64 to buffer
      const audioBuffer = Buffer.from(combinedBase64, 'base64');
      console.log(`📊 Decoded to ${audioBuffer.length} bytes of PCM data`);

      // Write to temporary WAV file
      const wavPath = `${RNFS.CachesDirectoryPath}/temp_audio_${Date.now()}.wav`;
      const wavData = this.createWavFile(audioBuffer);
      console.log(`📝 Created WAV file: ${wavData.length} bytes`);

      await RNFS.writeFile(wavPath, wavData.toString('base64'), 'base64');
      console.log('✅ WAV file written to:', wavPath);

      // Verify file was written
      const fileExists = await RNFS.exists(wavPath);
      console.log('📁 File exists:', fileExists);

      if (!fileExists) {
        throw new Error('WAV file was not created');
      }

      // Play the audio
      this.currentSound = new Sound(wavPath, '', (error) => {
        if (error) {
          console.error('❌ Failed to load sound:', error);
          console.error('Error details:', JSON.stringify(error));
          this.isPlaying = false;
          // Try to delete the failed file
          RNFS.unlink(wavPath).catch(e => console.log('Could not delete failed audio file:', e));
          // Process next chunk if any
          this.processChunks();
          return;
        }

        const duration = this.currentSound.getDuration();
        console.log(`▶️ Playing audio (duration: ${duration}s)...`);

        this.currentSound.play((success) => {
          if (success) {
            console.log('✅ Audio playback finished successfully');
          } else {
            console.error('❌ Audio playback failed');
          }

          // Cleanup
          this.currentSound.release();
          this.currentSound = null;
          RNFS.unlink(wavPath).catch(e => console.log('Could not delete audio file:', e));

          this.isPlaying = false;

          // Process next chunks if any
          if (this.audioChunks.length > 0) {
            console.log(`🔄 Processing next batch (${this.audioChunks.length} chunks queued)`);
            setTimeout(() => this.processChunks(), 100);
          } else {
            console.log('🏁 All audio chunks processed');
          }
        });
      });
    } catch (error) {
      console.error('❌ Error processing audio chunks:', error);
      console.error('Error stack:', error.stack);
      this.isPlaying = false;
      // Try to process remaining chunks
      if (this.audioChunks.length > 0) {
        setTimeout(() => this.processChunks(), 500);
      }
    }
  }

  createWavFile(pcmData) {
    const sampleRate = 16000;
    const numChannels = 1;
    const bitsPerSample = 16;
    const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
    const blockAlign = numChannels * (bitsPerSample / 8);
    const dataSize = pcmData.length;
    
    const buffer = Buffer.alloc(44 + dataSize);
    
    // RIFF header
    buffer.write('RIFF', 0);
    buffer.writeUInt32LE(36 + dataSize, 4);
    buffer.write('WAVE', 8);
    
    // fmt chunk
    buffer.write('fmt ', 12);
    buffer.writeUInt32LE(16, 16); // fmt chunk size
    buffer.writeUInt16LE(1, 20); // audio format (1 = PCM)
    buffer.writeUInt16LE(numChannels, 22);
    buffer.writeUInt32LE(sampleRate, 24);
    buffer.writeUInt32LE(byteRate, 28);
    buffer.writeUInt16LE(blockAlign, 32);
    buffer.writeUInt16LE(bitsPerSample, 34);
    
    // data chunk
    buffer.write('data', 36);
    buffer.writeUInt32LE(dataSize, 40);
    pcmData.copy(buffer, 44);
    
    return buffer;
  }

  clear() {
    console.log('🧹 Clearing audio queue');
    this.audioChunks = [];
    this.queue = [];
    
    if (this.currentSound) {
      this.currentSound.stop(() => {
        this.currentSound.release();
        this.currentSound = null;
      });
    }
    
    this.isPlaying = false;
  }
}

export default new AudioQueue();