# Bookmark Health Checker

A browser extension that automatically checks your bookmarks for broken links and organizes them by moving dead bookmarks to a dedicated "Dead Bookmarks" folder.

## Authors

- **Gergy** - Project lead and core development
- **MontereyTony** - Feature design and testing

## Features

- 🔗 **Automatic Health Checking**: Tests all bookmarks for availability
- 📁 **Smart Organization**: Creates and manages a "Dead Bookmarks" folder
- ⏱️ **Real-time Progress**: Shows checking progress with live updates
- 🛑 **Persistent Stop Control**: Stop button remains available even after tab changes
- 🌐 **Cross-Browser Support**: Works on Chrome, Brave, and Firefox
- 🔒 **Privacy First**: All processing happens locally - no data sent to external servers

## Screenshots

### Main Interface
Clean, simple interface with progress tracking and results summary.

### In Action
Watch as the extension systematically checks your bookmarks and organizes them automatically.

## Installation

### Chrome & Brave

1. **Download the Extension**
   ```bash
   git clone https://github.com/Gergy/bookmark-health-checker.git
   cd bookmark-health-checker
   ```

2. **Load in Browser**
   - Open Chrome/Brave and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the `bookmark-health-checker` folder

3. **Pin the Extension**
   - Click the puzzle piece icon in your toolbar
   - Find "Bookmark Health Checker" and click the pin icon

### Firefox

1. **Download the Extension**
   ```bash
   git clone https://github.com/Gergy/bookmark-health-checker.git
   cd bookmark-health-checker
   ```

2. **Prepare Firefox Version**
   ```bash
   # Rename the Firefox-specific files
   mv manifest_firefox.json manifest.json
   mv background_firefox.js background.js
   ```

3. **Load in Firefox**
   - Open Firefox and go to `about:debugging`
   - Click "This Firefox"
   - Click "Load Temporary Add-on"
   - Select the `manifest.json` file

## Usage

### Basic Operation

1. **Start Checking**
   - Click the extension icon in your toolbar
   - Click "Check All Bookmarks"
   - Watch the progress bar as it tests each bookmark

2. **Monitor Progress**
   - Real-time progress updates show current bookmark being checked
   - Progress bar indicates overall completion percentage
   - Status messages keep you informed throughout the process

3. **Stop if Needed**
   - Red "Stop Checking" button appears during operation
   - Stop button remains available even if you change tabs
   - Partial results are preserved if you stop early

4. **Review Results**
   - Summary shows: Alive bookmarks, Dead bookmarks, Moved bookmarks
   - Click "View Dead Bookmarks Folder" to review moved items
   - Decide whether to delete, fix, or restore dead bookmarks

### Advanced Features

- **Tab Persistence**: Close the popup and reopen - stop button remains available
- **Batch Processing**: Handles hundreds of bookmarks efficiently
- **Network Friendly**: Built-in delays prevent overwhelming servers
- **Error Handling**: Gracefully handles timeouts and network issues

## How It Works

### Health Check Process

1. **Discovery**: Scans your entire bookmark tree recursively
2. **Folder Creation**: Creates "Dead Bookmarks" folder if it doesn't exist
3. **Testing**: For each bookmark:
   - Attempts HTTP HEAD request (fast, headers only)
   - Falls back to GET request if HEAD fails
   - 8-second timeout for HEAD, 5-second timeout for GET
   - Marks as dead if both fail
4. **Organization**: Moves dead bookmarks to the dedicated folder
5. **Reporting**: Provides detailed results summary

### Technical Details

- **Network Requests**: Uses `fetch()` with `no-cors` mode for compatibility
- **Timeout Handling**: AbortController for proper request cancellation
- **State Management**: Background script maintains checking state
- **Progress Updates**: Real-time communication between popup and background
- **Error Recovery**: Continues processing even if individual bookmarks fail

## Privacy & Security

### What We Access
- **Bookmarks Permission**: Read and modify your bookmarks
- **Network Access**: Test bookmark URLs for availability
- **Active Tab**: Required for extension popup functionality

### What We DON'T Do
- ❌ No data collection or analytics
- ❌ No external servers or APIs
- ❌ No tracking or monitoring
- ❌ No bookmark content analysis beyond basic connectivity

### Security Considerations
- Only makes HEAD/GET requests to test connectivity
- Doesn't download or parse page content
- Doesn't execute JavaScript from checked sites
- All processing happens locally in your browser

## Troubleshooting

### Extension Won't Load
- Ensure you're using Chrome 88+ or recent Firefox version
- Check that all files are in the same folder
- Verify Developer mode is enabled
- Try reloading the extension after changes

### Some Bookmarks Marked as Dead Incorrectly
- Sites with strict CORS policies may appear dead
- Slow servers might timeout (normal behavior)
- Corporate firewalls can interfere with checking
- Temporary server issues can cause false positives

### Stop Button Not Working
- Refresh the extension and try again
- Check browser console for error messages
- Ensure you're using the latest version

### Performance Issues
- Large bookmark collections (1000+) take time
- Network speed affects checking duration
- Consider running during off-peak hours
- Use stop button if system becomes slow

## Contributing

We welcome contributions! Here's how to get involved:

### Development Setup

1. **Fork the Repository**
   ```bash
   git clone https://github.com/YOUR-USERNAME/bookmark-health-checker.git
   ```

2. **Make Changes**
   - Edit the source files
   - Test thoroughly in multiple browsers
   - Follow existing code style

3. **Submit Pull Request**
   - Clear description of changes
   - Include testing steps
   - Reference any related issues

### Code Structure

```
bookmark-health-checker/
├── manifest.json              # Chrome/Brave manifest (Manifest V3)
├── manifest_firefox.json      # Firefox manifest (Manifest V2)
├── popup.html                 # Extension popup interface
├── popup.js                   # Popup logic and UI handling
├── background.js              # Chrome/Brave background script
├── background_firefox.js      # Firefox background script
├── popup_fixed.html          # Alternative popup version
└── README.md                 # This file
```

### Reporting Issues

Found a bug? Please include:
- Browser and version
- Steps to reproduce
- Expected vs actual behavior
- Console error messages (if any)

## Changelog

### Version 1.0.0 (Current)
- ✅ Initial release
- ✅ Basic bookmark health checking
- ✅ Automatic dead bookmark organization
- ✅ Real-time progress tracking
- ✅ Persistent stop button functionality
- ✅ Chrome, Brave, and Firefox support

### Planned Features
- 🔄 Scheduled automatic checking
- 📊 Detailed reporting and statistics
- 🎨 Customizable themes
- ⚙️ Advanced filtering options
- 📤 Export/import bookmark health reports

## License

MIT License - feel free to use, modify, and distribute.

## Support

- **Issues**: [GitHub Issues](https://github.com/Gergy/bookmark-health-checker/issues)
- **Discussions**: [GitHub Discussions](https://github.com/Gergy/bookmark-health-checker/discussions)
- **Email**: For private matters only

---

**Made with ❤️ by Gergy and MontereyTony**

*Keep your bookmarks healthy and organized!*
