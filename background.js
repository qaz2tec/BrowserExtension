chrome.commands.onCommand.addListener((command) => {
  if (command === "toggle-pin") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs.length > 0) {
        const tab = tabs[0];
        chrome.tabs.update(tab.id, { pinned: !tab.pinned });
      }
    });
  }
});

