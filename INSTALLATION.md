# Installation Guide

Detailed installation instructions for Bookmark Health Checker by Gergy and MontereyTony.

## Prerequisites

### Supported Browsers
- **Chrome**: Version 88 or higher
- **Brave**: Current version (Chromium-based)
- **Firefox**: Version 85 or higher

### System Requirements
- Any operating system (Windows, macOS, Linux)
- Internet connection for bookmark checking
- At least 1MB of free disk space

## Quick Start

### Method 1: Download Release (Recommended)

1. **Download Latest Release**
   - Go to [Releases](https://github.com/Gergy/bookmark-health-checker/releases)
   - Download the latest `.zip` file
   - Extract to a folder on your computer

2. **Install in Browser**
   - Follow browser-specific instructions below

### Method 2: Clone Repository

```bash
# Clone the repository
git clone https://github.com/Gergy/bookmark-health-checker.git

# Navigate to the folder
cd bookmark-health-checker
```

## Browser-Specific Installation

### Chrome Installation

1. **Open Extensions Page**
   - Type `chrome://extensions/` in address bar
   - OR: Menu → More Tools → Extensions

2. **Enable Developer Mode**
   - Toggle "Developer mode" switch (top right)

3. **Load Extension**
   - Click "Load unpacked"
   - Select the `bookmark-health-checker` folder
   - Extension should appear in your extensions list

4. **Pin Extension**
   - Click puzzle piece icon in toolbar
   - Find "Bookmark Health Checker"
   - Click pin icon to keep it visible

### Brave Installation

1. **Open Extensions Page**
   - Type `brave://extensions/` in address bar
   - OR: Menu → More Tools → Extensions

2. **Enable Developer Mode**
   - Toggle "Developer mode" switch (top right)

3. **Load Extension**
   - Click "Load unpacked"
   - Select the `bookmark-health-checker` folder
   - Extension should appear in your extensions list

4. **Pin Extension**
   - Click puzzle piece icon in toolbar
   - Find "Bookmark Health Checker"
   - Click pin icon to keep it visible

### Firefox Installation

1. **Prepare Firefox Version**
   ```bash
   # In the bookmark-health-checker folder:
   cp manifest_firefox.json manifest.json
   cp background_firefox.js background.js
   ```

2. **Open Debug Page**
   - Type `about:debugging` in address bar
   - Click "This Firefox" on the left

3. **Load Extension**
   - Click "Load Temporary Add-on..."
   - Select the `manifest.json` file
   - Extension should appear in add-ons list

**Note**: Firefox temporary add-ons are removed when you close the browser. For permanent installation, you'd need to sign the extension through Mozilla.

## Verification

### Test Installation

1. **Find Extension Icon**
   - Look for the bookmark icon in your toolbar
   - If not visible, check the extensions menu (puzzle piece icon)

2. **Open Extension**
   - Click the extension icon
   - You should see the "Bookmark Health Checker" popup

3. **Test Functionality**
   - Click "Check All Bookmarks" (if you have bookmarks to test)
   - Verify the interface loads and responds

### Troubleshooting Installation

#### Extension Won't Load

**Chrome/Brave:**
- Ensure you extracted the zip file completely
- Check that `manifest.json` exists in the folder
- Verify Developer mode is enabled
- Try refreshing the extensions page

**Firefox:**
- Ensure you renamed the Firefox files correctly
- Check that `manifest.json` is the Firefox version
- Try reloading from `about:debugging`

#### Permission Warnings

The extension requests these permissions:
- **Bookmarks**: To read and organize your bookmarks
- **Active Tab**: For the extension popup to function
- **Host Permissions**: To test bookmark URLs for availability

These are necessary for the extension to work and are only used locally.

#### Icon Not Showing

1. **Chrome/Brave:**
   - Click the puzzle piece icon (Extensions menu)
   - Find "Bookmark Health Checker"
   - Click the pin icon to add it to toolbar

2. **Firefox:**
   - Right-click on toolbar
   - Select "Customize Toolbar"
   - Drag the extension icon to your preferred location

## Updates

### Manual Updates

1. **Download New Release**
   - Check [Releases](https://github.com/Gergy/bookmark-health-checker/releases) for updates
   - Download latest version

2. **Replace Files**
   - Replace old extension folder with new files
   - Keep the same folder name/location

3. **Reload Extension**
   - Go to extensions page
   - Click refresh icon on Bookmark Health Checker
   - Verify new version is loaded

### Git Updates

If you cloned the repository:

```bash
# Navigate to extension folder
cd bookmark-health-checker

# Pull latest changes
git pull origin main

# Reload extension in browser
```

## Uninstallation

### Remove Extension

1. **Go to Extensions Page**
   - Chrome: `chrome://extensions/`
   - Brave: `brave://extensions/`
   - Firefox: `about:addons`

2. **Find Extension**
   - Locate "Bookmark Health Checker"

3. **Remove**
   - Chrome/Brave: Click "Remove" button
   - Firefox: Click "..." → "Remove"

### Clean Up

The extension creates a "Dead Bookmarks" folder. After uninstalling:
- This folder and any moved bookmarks remain
- You can manually delete the folder if desired
- Or keep it to review previously identified dead links

## Support

If you encounter installation issues:

1. **Check Requirements**: Verify your browser version is supported
2. **Review Logs**: Check browser console for error messages
3. **Try Fresh Install**: Delete folder and reinstall
4. **Report Issues**: Create an issue on GitHub with details

---

**Happy bookmark organizing!**

*By Gergy and MontereyTony*
