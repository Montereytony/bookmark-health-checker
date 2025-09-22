// Background script for bookmark health checking

let isChecking = false;
let shouldStop = false;

chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) {
  if (message.action === 'checkBookmarks') {
    checkAllBookmarks()
      .then(function(response) {
        sendResponse(response);
      })
      .catch(function(error) {
        sendResponse({ success: false, error: error.message });
      });
    return true; // Will respond asynchronously
  } else if (message.action === 'stopChecking') {
    shouldStop = true;
    sendResponse({ success: true });
  } else if (message.action === 'isRunning') {
    sendResponse({ isRunning: isChecking });
  } else if (message.action === 'openDeadFolder') {
    openDeadBookmarksFolder()
      .then(function(response) {
        sendResponse(response);
      })
      .catch(function(error) {
        sendResponse({ success: false, error: error.message });
      });
    return true; // Will respond asynchronously
  }
});

async function checkAllBookmarks() {
  try {
    console.log('Starting bookmark health check...');
    
    // Reset stop flag and set checking state
    shouldStop = false;
    isChecking = true;
    
    // Get all bookmarks
    const bookmarkTree = await chrome.bookmarks.getTree();
    const allBookmarks = extractBookmarks(bookmarkTree);
    
    console.log(`Found ${allBookmarks.length} bookmarks to check`);
    
    // Ensure dead bookmarks folder exists
    const deadFolder = await ensureDeadBookmarksFolder();
    
    let aliveCount = 0;
    let deadCount = 0;
    let movedCount = 0;
    
    // Check each bookmark
    for (let i = 0; i < allBookmarks.length; i++) {
      // Check if user requested stop
      if (shouldStop) {
        console.log('Bookmark checking stopped by user');
        break;
      }
      
      const bookmark = allBookmarks[i];
      
      // Send progress update to popup if it's open
      try {
        chrome.runtime.sendMessage({
          type: 'progress',
          current: i + 1,
          total: allBookmarks.length
        }).catch(function() {
          // Ignore errors if popup is closed
        });
      } catch (e) {
        // Popup might be closed, continue silently
      }
      
      try {
        const isAlive = await checkBookmarkHealth(bookmark.url);
        
        if (isAlive) {
          aliveCount++;
        } else {
          deadCount++;
          // Move to dead folder
          await chrome.bookmarks.move(bookmark.id, {
            parentId: deadFolder.id
          });
          movedCount++;
          console.log(`Moved dead bookmark: ${bookmark.title} (${bookmark.url})`);
        }
      } catch (error) {
        console.error(`Error checking bookmark ${bookmark.title}:`, error);
        // Treat errors as dead bookmarks
        deadCount++;
      }
      
      // Small delay to avoid overwhelming the network
      await sleep(100);
    }
    
    // Reset checking state
    isChecking = false;
    
    return {
      success: true,
      stopped: shouldStop,
      results: {
        alive: aliveCount,
        dead: deadCount,
        moved: movedCount
      }
    };
    
  } catch (error) {
    console.error('Error in checkAllBookmarks:', error);
    isChecking = false;
    return {
      success: false,
      error: error.message
    };
  }
}

function extractBookmarks(bookmarkNodes) {
  let bookmarks = [];
  
  function traverse(nodes) {
    for (const node of nodes) {
      if (node.url) {
        // Skip JavaScript bookmarklets and other unsupported protocols
        if (node.url.startsWith('http://') || node.url.startsWith('https://')) {
          bookmarks.push({
            id: node.id,
            title: node.title,
            url: node.url,
            parentId: node.parentId
          });
        }
      } else if (node.children) {
        traverse(node.children);
      }
    }
  }
  
  traverse(bookmarkNodes);
  return bookmarks;
}

async function checkBookmarkHealth(url) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000); // 8 second timeout
    
    const response = await fetch(url, {
      method: 'HEAD',
      signal: controller.signal,
      mode: 'no-cors'
    });
    
    clearTimeout(timeoutId);
    return true; // If we get here, the request succeeded
    
  } catch (error) {
    // Try with a simple GET request as fallback
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout for GET
      
      await fetch(url, {
        method: 'GET',
        signal: controller.signal,
        mode: 'no-cors'
      });
      
      clearTimeout(timeoutId);
      return true;
      
    } catch (fallbackError) {
      console.log(`Bookmark failed: ${url} - ${error.message}`);
      return false;
    }
  }
}

async function ensureDeadBookmarksFolder() {
  try {
    // Search for existing "Dead Bookmarks" folder
    const searchResults = await chrome.bookmarks.search('Dead Bookmarks');
    const existingFolder = searchResults.find(result => !result.url); // Folders don't have URLs
    
    if (existingFolder) {
      return existingFolder;
    }
    
    // Create the folder in the bookmarks bar
    const bookmarkBar = await chrome.bookmarks.getTree();
    const bookmarkBarId = bookmarkBar[0].children.find(child => child.title === 'Bookmarks bar')?.id || '1';
    
    const deadFolder = await chrome.bookmarks.create({
      parentId: bookmarkBarId,
      title: 'Dead Bookmarks'
    });
    
    console.log('Created Dead Bookmarks folder');
    return deadFolder;
    
  } catch (error) {
    console.error('Error ensuring dead bookmarks folder:', error);
    throw error;
  }
}

async function openDeadBookmarksFolder() {
  try {
    const searchResults = await chrome.bookmarks.search('Dead Bookmarks');
    const deadFolder = searchResults.find(result => !result.url);
    
    if (deadFolder) {
      // Open bookmarks manager and navigate to the folder
      chrome.tabs.create({
        url: `chrome://bookmarks/?id=${deadFolder.id}`
      });
      return { success: true };
    } else {
      return { success: false, error: 'Dead Bookmarks folder not found' };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
