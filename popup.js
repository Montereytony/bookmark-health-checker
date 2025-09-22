document.addEventListener('DOMContentLoaded', function() {
  const checkButton = document.getElementById('checkBookmarks');
  const stopButton = document.getElementById('stopCheck');
  const viewDeadButton = document.getElementById('viewDeadFolder');
  const statusDiv = document.getElementById('status');
  const progressBar = document.getElementById('progressBar');
  const progressFill = document.getElementById('progressFill');
  const resultsDiv = document.getElementById('results');

  checkButton.addEventListener('click', checkBookmarks);
  stopButton.addEventListener('click', stopChecking);
  viewDeadButton.addEventListener('click', viewDeadFolder);

  // Check if already running when popup opens
  chrome.runtime.sendMessage({ action: 'isRunning' }, function(response) {
    if (response && response.isRunning) {
      checkButton.style.display = 'none';
      stopButton.style.display = 'block';
      statusDiv.textContent = 'Bookmark check in progress...';
      progressBar.style.display = 'block';
    }
  });

  function checkBookmarks() {
    checkButton.disabled = true;
    checkButton.style.display = 'none';
    stopButton.style.display = 'block';
    statusDiv.textContent = 'Starting bookmark check...';
    progressBar.style.display = 'block';
    resultsDiv.innerHTML = '';

    chrome.runtime.sendMessage({
      action: 'checkBookmarks'
    }, function(response) {
      if (chrome.runtime.lastError) {
        statusDiv.textContent = 'Error: ' + chrome.runtime.lastError.message;
      } else if (response && response.success) {
        if (response.stopped) {
          statusDiv.textContent = 'Bookmark check stopped by user';
          displayResults(response.results, true);
        } else {
          statusDiv.textContent = 'Bookmark check completed!';
          displayResults(response.results);
        }
      } else {
        statusDiv.textContent = 'Error: ' + (response?.error || 'Unknown error');
      }

      // Reset buttons
      checkButton.disabled = false;
      checkButton.style.display = 'block';
      stopButton.style.display = 'none';
      stopButton.disabled = false;
      progressBar.style.display = 'none';
    });
  }

  function stopChecking() {
    chrome.runtime.sendMessage({
      action: 'stopChecking'
    }, function(response) {
      if (chrome.runtime.lastError) {
        console.error('Error stopping check:', chrome.runtime.lastError);
      }
    });
    statusDiv.textContent = 'Stopping bookmark check...';
    stopButton.disabled = true;
  }

  function viewDeadFolder() {
    chrome.runtime.sendMessage({
      action: 'openDeadFolder'
    }, function(response) {
      if (chrome.runtime.lastError) {
        statusDiv.textContent = 'Error opening folder: ' + chrome.runtime.lastError.message;
      } else if (response && response.success) {
        window.close();
      } else {
        statusDiv.textContent = response?.error || 'Dead bookmarks folder not found';
      }
    });
  }

  function displayResults(results, wasStopped = false) {
    if (!results) return;

    const stoppedText = wasStopped ? ' (stopped early)' : '';
    resultsDiv.innerHTML = `
      <div><strong>Results${stoppedText}:</strong></div>
      <div>✓ Alive: ${results.alive}</div>
      <div>✗ Dead: ${results.dead}</div>
      <div>📁 Moved to dead folder: ${results.moved}</div>
    `;
  }

  // Listen for progress updates
  chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) {
    if (message.type === 'progress') {
      const percentage = (message.current / message.total) * 100;
      progressFill.style.width = percentage + '%';
      statusDiv.textContent = `Checking ${message.current}/${message.total} bookmarks...`;
    }
  });
});
