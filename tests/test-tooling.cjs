const { chromium } = require('playwright');
const fs = require('node:fs');
const candidates = [process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'];
exports.launchBrowser = () => {
  const executablePath = candidates.find(path => path && fs.existsSync(path));
  return chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
};
