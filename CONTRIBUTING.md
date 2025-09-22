# Contributing to Bookmark Health Checker

Thanks for your interest in contributing! This document outlines how to contribute effectively to the project.

## Authors & Maintainers

- **Gergy** - Project lead and core development
- **MontereyTony** - Feature design and testing

## Getting Started

### Development Environment

1. **Fork and Clone**
   ```bash
   git fork https://github.com/Gergy/bookmark-health-checker.git
   git clone https://github.com/YOUR-USERNAME/bookmark-health-checker.git
   cd bookmark-health-checker
   ```

2. **Load in Browser**
   - Chrome/Brave: Load as unpacked extension
   - Firefox: Load as temporary add-on
   - Test all functionality before making changes

3. **Development Workflow**
   - Make changes to source files
   - Reload extension in browser
   - Test thoroughly
   - Submit pull request

## Code Guidelines

### JavaScript Standards

- Use `function` declarations for better compatibility
- Avoid arrow functions in extension contexts
- Use callbacks with Chrome APIs (not async/await in popups)
- Handle errors gracefully with try/catch blocks
- Add meaningful comments for complex logic

### File Organization

```
bookmark-health-checker/
├── manifest.json              # Chrome manifest (V3)
├── manifest_firefox.json      # Firefox manifest (V2)  
├── popup.html                 # UI structure
├── popup.js                   # UI logic
├── background.js              # Chrome background script
├── background_firefox.js      # Firefox background script
└── docs/                      # Documentation
```

### Browser Compatibility

- **Chrome 88+**: Manifest V3, service workers
- **Firefox 85+**: Manifest V2, background scripts  
- **Brave**: Same as Chrome (Chromium-based)
- Test in all supported browsers before submitting

## Making Changes

### Small Fixes

For bug fixes and small improvements:

1. Create a descriptive branch name
2. Make focused, minimal changes
3. Test thoroughly
4. Submit pull request with clear description

### New Features

For new features:

1. **Open an Issue First**
   - Describe the proposed feature
   - Discuss implementation approach
   - Get feedback from maintainers

2. **Implementation**
   - Follow existing code patterns
   - Maintain backward compatibility
   - Add appropriate error handling
   - Update documentation

3. **Testing Requirements**
   - Test in Chrome, Brave, and Firefox
   - Test with various bookmark collections
   - Test edge cases (no bookmarks, network issues, etc.)
   - Verify stop/start functionality

## Testing Guidelines

### Manual Testing Checklist

- [ ] Extension loads without errors
- [ ] Popup opens and displays correctly
- [ ] "Check All Bookmarks" starts the process
- [ ] Progress bar updates correctly
- [ ] "Stop Checking" button works
- [ ] Stop button persists across tab changes
- [ ] Results display properly
- [ ] "View Dead Bookmarks Folder" opens correctly
- [ ] Dead bookmarks are moved to correct folder

### Cross-Browser Testing

- [ ] Chrome (latest)
- [ ] Brave (latest)
- [ ] Firefox (latest)
- [ ] Test with different bookmark structures
- [ ] Test with large bookmark collections (100+)

### Error Scenarios

- [ ] No internet connection
- [ ] Sites that timeout
- [ ] Sites with CORS restrictions
- [ ] Empty bookmark folders
- [ ] Duplicate folder names

## Code Review Process

### Pull Request Requirements

1. **Clear Description**
   - What changes were made
   - Why they were needed
   - How to test them

2. **Testing Evidence**
   - Screenshots/GIFs if UI changes
   - List of browsers tested
   - Any special testing conditions

3. **Code Quality**
   - Follow existing patterns
   - No unnecessary complexity
   - Proper error handling
   - Meaningful variable names

### Review Criteria

Maintainers will review for:

- **Functionality**: Does it work as intended?
- **Compatibility**: Works across all supported browsers?
- **Performance**: Doesn't slow down the extension?
- **Security**: No security vulnerabilities introduced?
- **UX**: Maintains good user experience?
- **Code Quality**: Clean, maintainable code?

## Issue Reporting

### Bug Reports

Include:
- Browser and version
- Steps to reproduce
- Expected behavior
- Actual behavior  
- Console errors (if any)
- Number of bookmarks being checked

### Feature Requests

Include:
- Clear description of desired feature
- Use case / why it's needed
- Suggested implementation approach
- Any alternatives considered

## Communication

- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General questions and ideas
- **Pull Requests**: Code changes and improvements

## Recognition

Contributors will be:
- Listed in release notes
- Credited in commit messages
- Added to contributor list (if desired)
- Given appropriate recognition for significant contributions

## Questions?

Feel free to:
- Open an issue for questions
- Start a discussion for broader topics
- Reach out to maintainers directly for sensitive matters

---

**Thank you for contributing to Bookmark Health Checker!**

*Made with ❤️ by Gergy and MontereyTony*
