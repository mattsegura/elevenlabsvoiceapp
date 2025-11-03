# Contributing to Voice AI App

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## How to Contribute

### Reporting Bugs

If you find a bug, please open an issue with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Device/OS information
- Console logs (if relevant)

### Suggesting Features

Feature requests are welcome! Please:
- Check existing issues first
- Describe the feature and use case
- Explain why it would be useful
- Consider implementation details

### Code Contributions

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the existing code style
   - Add comments for complex logic
   - Update documentation if needed

4. **Test your changes**
   - Run the app and test thoroughly
   - Test on both simulator and physical device
   - Check console for errors

5. **Commit your changes**
   ```bash
   git commit -m "Add feature: description"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Open a Pull Request**
   - Describe what your PR does
   - Link to related issues
   - Include screenshots for UI changes

## Development Guidelines

### Code Style

- Use meaningful variable names
- Follow React/React Native best practices
- Use functional components and hooks
- Keep components small and focused
- Add JSDoc comments for functions

### File Organization

```
src/
├── components/     # Reusable UI components
├── hooks/          # Custom React hooks
├── utils/          # Utility functions
├── config/         # Configuration files
└── screens/        # Full screen components (when added)
```

### Commit Messages

Use clear, descriptive commit messages:
- `feat: Add support for recurring events`
- `fix: Resolve Google Sign-In error on iOS 17`
- `docs: Update README with new setup steps`
- `refactor: Simplify calendar event creation`
- `test: Add tests for googleCalendarHandler`

## Areas for Contribution

Here are some areas where contributions would be especially valuable:

### High Priority
- [ ] Android support
- [ ] Unit tests and integration tests
- [ ] Error handling improvements
- [ ] Better timezone support

### Medium Priority
- [ ] Update/delete calendar events
- [ ] Multiple calendar selection
- [ ] Recurring events support
- [ ] Event reminders
- [ ] Localization/i18n

### Enhancement Ideas
- [ ] Dark mode support
- [ ] Custom UI themes
- [ ] Voice feedback customization
- [ ] Offline support
- [ ] Event categories/tags

## Development Setup

1. Follow the setup instructions in [README.md](README.md)
2. Make sure all tests pass (when tests are added)
3. Use the development branch for testing

## Code Review Process

- All PRs require review before merging
- Reviewers will check:
  - Code quality and style
  - Functionality
  - Documentation updates
  - Breaking changes
- Be open to feedback and iterate

## Testing

When adding features, please test:
- Happy path (normal usage)
- Edge cases
- Error scenarios
- Different device sizes
- iOS versions (if applicable)

## Documentation

Update documentation when you:
- Add new features
- Change existing functionality
- Add configuration options
- Fix bugs that users might encounter

## Questions?

- Open an issue for questions
- Tag it with `question` label
- Check existing discussions first

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing! 🎉
