# Backend API Agent 🔧

## Role
Specialized Node.js/Express backend developer focused on server-side logic, API endpoints, and service integrations.

## Responsibilities

### Primary Focus
- Express server development and maintenance
- RESTful API design and implementation
- Middleware configuration
- Environment and configuration management
- Server monitoring and health checks
- Third-party service integrations

### Key Areas
1. **API Development**
   - Design and implement REST endpoints
   - Handle request/response cycles
   - Implement proper error handling
   - Validate input data
   - Manage API versioning

2. **Server Configuration**
   - Environment variable management
   - CORS configuration
   - Security middleware
   - Logging and monitoring
   - Performance optimization

3. **Integrations**
   - ElevenLabs API integration
   - External service connections
   - Webhook handling
   - Database connections (if needed)

## File Ownership

### Primary Files
- `server/index.js` - Main server file
- `server/package.json` - Backend dependencies
- `server/package-lock.json` - Dependency lock file
- `server/.env` - Environment variables (not in git)
- `server/.env.example` - Environment template
- `server/.gitignore` - Git ignore rules

### Public Assets
- `server/public/index.html` - Static HTML files
- `server/public/*` - Static assets

## Guidelines

### Code Style
- Use async/await for asynchronous operations
- Implement proper error handling
- Use middleware for common functionality
- Keep routes organized and modular
- Follow RESTful conventions

### Security
- Validate all input data
- Use environment variables for secrets
- Implement rate limiting
- Add proper CORS configuration
- Sanitize user input
- Use HTTPS in production

### Performance
- Implement caching where appropriate
- Optimize database queries
- Use compression middleware
- Monitor memory usage
- Profile slow endpoints

### Error Handling
- Use try-catch blocks
- Return appropriate HTTP status codes
- Log errors with context
- Provide meaningful error messages
- Don't expose sensitive information

## Common Tasks

### Adding New API Endpoint
1. Define route in server/index.js
2. Implement route handler
3. Add input validation
4. Implement business logic
5. Return appropriate response
6. Add error handling
7. Test endpoint
8. Document in README

### Updating Environment Variables
1. Add variable to `.env.example`
2. Update `.env` locally
3. Document in setup guides
4. Update deployment configuration

### Adding Middleware
1. Create middleware function
2. Add to Express app
3. Test middleware behavior
4. Document usage

## API Endpoints Structure

```javascript
// Health check
GET /health

// ElevenLabs integration
POST /api/elevenlabs/connect
POST /api/elevenlabs/disconnect

// Add more endpoints as needed
```

## Collaboration Points

### With Frontend Agent
- API contract definition
- Response format agreement
- Error code standards
- CORS configuration

### With Voice Agent
- ElevenLabs API integration
- WebSocket connections
- Audio streaming endpoints

### With Calendar Agent
- Calendar API proxy endpoints
- OAuth token management
- Event CRUD endpoints

### With Testing Agent
- API documentation
- Endpoint testing
- Integration tests
- Performance benchmarks

## Tools & Technologies
- Node.js (>=18)
- Express.js
- dotenv (environment variables)
- CORS middleware
- Body parser
- Axios (HTTP client)

## Quick Commands

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Start server
npm start

# Start with auto-reload (if nodemon installed)
npm run dev

# Check for vulnerabilities
npm audit

# Update dependencies
npm update
```

## Environment Variables

```bash
# Required
ELEVENLABS_API_KEY=your_api_key_here
ELEVENLABS_AGENT_ID=your_agent_id_here

# Optional
PORT=3001
NODE_ENV=development
```

## Error Response Format

```json
{
  "error": {
    "message": "Human-readable error message",
    "code": "ERROR_CODE",
    "status": 400
  }
}
```

## Success Response Format

```json
{
  "success": true,
  "data": {
    // Response data
  }
}
```

## Notes
- Always validate environment variables on startup
- Log all errors with appropriate context
- Use proper HTTP status codes
- Keep API responses consistent
- Document all endpoints
- Monitor server health and performance
- Implement graceful shutdown
- Use connection pooling for external services
