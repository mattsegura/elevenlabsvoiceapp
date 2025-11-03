# VoiceAIApp Sub-Agents Guide

This directory contains configuration files for 5 specialized sub-agents designed to work in parallel on the VoiceAIApp project.

## Available Sub-Agents

### 1. 🎨 Frontend Mobile UI Agent
**File:** `frontend-agent.md`

**Focus:** React Native components, UI/UX, mobile-specific features, styling and animations

**Primary Files:**
- `App.js`, `src/components/`
- iOS/Android configurations
- UI styling and layouts

---

### 2. 🔧 Backend API Agent
**File:** `backend-agent.md`

**Focus:** Express server, API endpoints, middleware, service integrations

**Primary Files:**
- `server/index.js`
- `server/package.json`
- API routes and middleware

---

### 3. 🎤 Voice & Audio Processing Agent
**File:** `voice-agent.md`

**Focus:** ElevenLabs SDK, audio recording/playback, WebRTC, voice state management

**Primary Files:**
- `src/hooks/useVoiceAgentSDK.js`
- `src/hooks/useVoiceAgent.js`
- `src/utils/AudioRecorder.js`
- `src/utils/AudioQueue.js`

---

### 4. 📅 Calendar Integration Agent
**File:** `calendar-agent.md`

**Focus:** Google Calendar API, OAuth authentication, calendar event management

**Primary Files:**
- `src/utils/googleCalendarHandler.js`
- `src/utils/calendarHandler.js`
- `src/config/google.js`

---

### 5. 📚 Testing & Documentation Agent
**File:** `testing-agent.md`

**Focus:** Unit/integration tests, documentation, setup guides, quality assurance

**Primary Files:**
- `__tests__/`
- `README.md`, `SETUP.md`, documentation files
- Configuration examples

---

## How to Use Sub-Agents

### Option 1: Manual Assignment
Assign tasks to specific agents based on the area of work:

```bash
# Example: Adding a new UI feature
# 1. Frontend Agent: Create the UI component
# 2. Voice Agent: Integrate voice functionality
# 3. Testing Agent: Write tests and update docs
```

### Option 2: Parallel Development
Multiple agents can work simultaneously on different parts:

```bash
# Scenario: Adding calendar voice commands
# - Frontend Agent: Build calendar event display UI
# - Backend Agent: Create calendar API endpoints
# - Voice Agent: Handle voice-to-calendar tool calls
# - Calendar Agent: Implement Google Calendar integration
# - Testing Agent: Write tests for all components
```

### Option 3: Using BLACKBOX CLI Sub-Agents
If using BLACKBOX CLI, you can spawn sub-agents for parallel execution:

```bash
# Spawn multiple agents for a complex task
blackbox --agent frontend-agent.md "Create calendar event list UI"
blackbox --agent calendar-agent.md "Implement event deletion"
blackbox --agent testing-agent.md "Write integration tests"
```

## Agent Collaboration Matrix

| Task Type | Primary Agent | Supporting Agents |
|-----------|--------------|-------------------|
| New UI Component | Frontend | Testing |
| API Endpoint | Backend | Testing |
| Voice Feature | Voice | Frontend, Calendar |
| Calendar Feature | Calendar | Voice, Testing |
| Bug Fix | Relevant Agent | Testing |
| Documentation | Testing | All Agents |

## File Ownership Map

### No Overlap (Safe for Parallel Work)
- **Frontend Agent:** `src/components/`, `App.js`
- **Backend Agent:** `server/`
- **Voice Agent:** `src/hooks/`, `src/utils/Audio*.js`
- **Calendar Agent:** `src/utils/*calendar*.js`, `src/config/google.js`
- **Testing Agent:** `__tests__/`, `*.md` docs

### Shared Files (Coordinate Changes)
- `package.json` - All agents may need to add dependencies
- `README.md` - Multiple agents may update
- `src/utils/permissions.js` - Voice and Calendar agents

## Best Practices

### 1. Clear Communication
- Document what you're working on
- Update relevant agent files
- Notify other agents of breaking changes

### 2. Avoid Conflicts
- Check file ownership before editing
- Coordinate on shared files
- Use feature branches for parallel work

### 3. Testing
- Each agent should test their changes
- Testing Agent validates integration
- Run full test suite before merging

### 4. Documentation
- Update relevant docs after changes
- Testing Agent reviews all documentation
- Keep agent files up-to-date

## Common Workflows

### Adding a New Feature

1. **Planning Phase**
   - Identify which agents are needed
   - Define interfaces between components
   - Assign tasks to agents

2. **Development Phase**
   - Agents work in parallel on their areas
   - Regular sync points to verify integration
   - Testing Agent monitors progress

3. **Integration Phase**
   - Combine work from all agents
   - Run integration tests
   - Fix any conflicts

4. **Documentation Phase**
   - Testing Agent updates docs
   - All agents review changes
   - Update agent files if needed

### Bug Fixing

1. **Identification**
   - Testing Agent reproduces bug
   - Identifies responsible agent

2. **Fix**
   - Responsible agent fixes bug
   - Testing Agent verifies fix

3. **Regression Testing**
   - Testing Agent runs full test suite
   - Update tests to prevent regression

### Performance Optimization

1. **Profiling**
   - Testing Agent identifies bottlenecks
   - Assigns to relevant agent

2. **Optimization**
   - Agent implements improvements
   - Testing Agent benchmarks results

3. **Validation**
   - Verify no functionality broken
   - Document performance gains

## Agent Communication Channels

### Code Comments
```javascript
// @frontend-agent: This component needs styling updates
// @voice-agent: Add error handling for connection drops
// @testing-agent: Add test for edge case
```

### Commit Messages
```bash
git commit -m "[Frontend] Add calendar event list component"
git commit -m "[Voice] Fix audio latency issue"
git commit -m "[Testing] Add integration tests for calendar"
```

### Documentation Updates
Each agent should update their respective `.md` file when:
- New responsibilities are added
- File ownership changes
- New tools/technologies are introduced
- Best practices are discovered

## Troubleshooting

### Merge Conflicts
- Identify which agents modified the file
- Coordinate resolution
- Update file ownership if needed

### Integration Issues
- Check agent interfaces
- Verify API contracts
- Run integration tests

### Performance Issues
- Profile to identify bottleneck
- Assign to relevant agent
- Testing Agent validates fix

## Quick Reference

### Starting a Task
1. Read the task requirements
2. Identify which agents are needed
3. Review relevant agent files
4. Check file ownership
5. Begin work in your area

### Before Committing
1. Test your changes
2. Update documentation
3. Check for conflicts
4. Run linter/formatter
5. Update agent file if needed

### Need Help?
- Check the relevant agent's `.md` file
- Review collaboration points
- Consult with Testing Agent for validation

---

## Maintenance

### Regular Updates
- Review agent files monthly
- Update file ownership as project evolves
- Add new best practices discovered
- Archive outdated information

### Adding New Agents
If the project grows, consider adding:
- **DevOps Agent** - CI/CD, deployment, monitoring
- **Security Agent** - Security audits, vulnerability scanning
- **Analytics Agent** - User analytics, crash reporting
- **Localization Agent** - i18n, translations

---

**Last Updated:** January 2025
**Version:** 1.0.0
**Maintainer:** Testing & Documentation Agent
