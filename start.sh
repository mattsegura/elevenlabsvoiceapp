#!/bin/bash

echo "🚀 Starting Voice AI App..."
echo ""

# Check if .env exists in server directory
if [ ! -f "server/.env" ]; then
    echo "⚠️  No .env file found in server directory!"
    echo "Creating .env from .env.example..."
    cp server/.env.example server/.env
    echo ""
    echo "📝 Please edit server/.env and add your ElevenLabs credentials:"
    echo "   - ELEVENLABS_API_KEY"
    echo "   - ELEVENLABS_AGENT_ID"
    echo ""
    echo "Then run this script again."
    exit 1
fi

# Start the backend server in background
echo "🖥️  Starting backend server..."
cd server && npm start &
SERVER_PID=$!
cd ..

# Wait for server to start
sleep 3

# Check if server is running
if ! curl -s http://localhost:3001/health > /dev/null; then
    echo "❌ Backend server failed to start. Check server/.env configuration."
    kill $SERVER_PID 2>/dev/null
    exit 1
fi

echo "✅ Backend server running on http://localhost:3001"
echo ""

# Start Metro bundler
echo "📱 Starting React Native..."
npx react-native start

# Cleanup on exit
trap "kill $SERVER_PID 2>/dev/null" EXIT