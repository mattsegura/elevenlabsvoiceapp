const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const { ElevenLabsClient } = require('@elevenlabs/elevenlabs-js');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize ElevenLabs client
const elevenlabs = new ElevenLabsClient({
  apiKey: process.env.ELEVENLABS_API_KEY,
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Serve index.html at root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Endpoint to get signed URL for conversational AI (WebSocket)
app.get('/api/elevenlabs/signed-url', async (req, res) => {
  try {
    if (!process.env.ELEVENLABS_API_KEY) {
      throw new Error('ELEVENLABS_API_KEY is not configured');
    }

    if (!process.env.ELEVENLABS_AGENT_ID) {
      throw new Error('ELEVENLABS_AGENT_ID is not configured');
    }

    // Get signed URL from ElevenLabs using the correct API path
    const response = await elevenlabs.conversationalAi.conversations.getSignedUrl({
      agentId: process.env.ELEVENLABS_AGENT_ID,
    });

    res.json({ signedUrl: response.signedUrl });
  } catch (error) {
    console.error('Error getting signed URL:', error);
    res.status(500).json({
      error: 'Failed to get signed URL',
      message: error.message
    });
  }
});

// Endpoint to get conversation token for WebRTC
app.get('/api/elevenlabs/conversation-token', async (req, res) => {
  try {
    if (!process.env.ELEVENLABS_API_KEY) {
      throw new Error('ELEVENLABS_API_KEY is not configured');
    }

    if (!process.env.ELEVENLABS_AGENT_ID) {
      throw new Error('ELEVENLABS_AGENT_ID is not configured');
    }

    // Get conversation token for WebRTC connection
    const response = await fetch(
      `https://api.elevenlabs.io/v1/convai/conversation/token?agent_id=${process.env.ELEVENLABS_AGENT_ID}`,
      {
        method: 'GET',
        headers: {
          'xi-api-key': process.env.ELEVENLABS_API_KEY,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to get conversation token: ${response.statusText}`);
    }

    const data = await response.json();
    res.json({ conversationToken: data.token });
  } catch (error) {
    console.error('Error getting conversation token:', error);
    res.status(500).json({
      error: 'Failed to get conversation token',
      message: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});