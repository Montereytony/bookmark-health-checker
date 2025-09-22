// Firefox-compatible background script

browser.runtime.onMessage.addListener((message, sender) => {
  if (message.action === 'checkBookmarks') {
    return checkAllBookmarks();
  } else if (message.action === 'openDeadFolder') {
    return openDeadBookmarksFolder();
  }
});

async function checkAllBookmarks() {
  try {
    console.log('Starting bookmark health check...');
    
    // Get all bookmarks
    const bookmarkTree = await browser.bookmarks.getTree();
    const allBookmarks = extractBookmarks(bookmarkTree);
    
    console.log(`Found ${allBookmarks.length} bookmarks to check`);
    
    // Ensure dead bookmarks folder exists
    const deadFolder = await ensureDeadBookmarksFolder();
    
    let aliveCount = 0;
    let deadCount = 0;
    let movedCount = 0;
    
    // Check each bookmark
    for (let i = 0; i < allBookmarks.length; i++) {
      const bookmark = allBookmarks[i];
      
      // Send progress update
      browser.runtime.sendMessage({
        type: 'progress',
        current: i + 1,
        total: allBookmarks.length
      });
      
      try {
        const isAlive = await checkBookmarkHealth(bookmark.url);
        
        if (isAlive) {
          aliveCount++;
        } else {
          deadCount++;
          // Move to dead folder
          await browser.bookmarks.move(bookmark.id, {
            parentId: deadFolder.id
          });
          movedCount++;
          console.log(`Moved dead bookmark: ${bookmark.title} (${bookmark.url})`);
        }
      } catch (error) {
        console.error(`Error checking bookmark ${bookmark.title}:`, error);
        deadCount++;
      }
      
      // Small delay to avoid overwhelming the network
      await sleep(100);
    }
    
    return {
      success: true,
      results: {
        alive: aliveCount,
        dead: deadCount,
        moved: movedCount
      }
    };
    
  } catch (error) {
    console.error('Error in checkAllBookmarks:', error);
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
        bookmarks.push({
          id: node.id,
          title: node.title,
          url: node.url,
          parentId: node.parentId
        });
      } else if (node.children) {
        traverse(node.children);
      }
    }
  }
  
  traverse(bookmarkNodes);
  return bookmarks;
}

async function checkBookmarkHealth(url) {
  return new Promise((resolve) => {
    const timeout = setTimeout(() => {
      resolve(false);
    }, 10000);
    
    fetch(url, {
      method: 'HEAD',
      mode: 'no-cors'
    })
    .then(() => {
      clearTimeout(timeout);
      resolve(true);
    })
    .catch(() => {
      fetch(url, {
        method: 'GET',
        mode: 'no-cors'
      })
      .then(() => {
        clearTimeout(timeout);
        resolve(true);
      })
      .catch(() => {
        clearTimeout(timeout);
        resolve(false);
      });
    });
  });
}

async function ensureDeadBookmarksFolder() {
  try {
    const searchResults = await browser.bookmarks.search('Dead Bookmarks');
    const existingFolder = searchResults.find(result => !result.url);
    
    if (existingFolder) {
      return existingFolder;
    }
    
    // Create the folder
    const deadFolder = await browser.bookmarks.create({
      title: 'Dead Bookmarks',
      type: 'folder'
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
    const searchResults = await browser.bookmarks.search('Dead Bookmarks');
    const deadFolder = searchResults.find(result => !result.url);
    
    if (deadFolder) {
      browser.tabs.create({
        url: `moz-extension://${browser.runtime.id}/popup.html?folder=${deadFolder.id}`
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
