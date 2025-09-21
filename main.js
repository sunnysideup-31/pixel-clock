const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

if (require('electron-squirrel-startup')) {
  app.quit();
}

const SCALE = 10; // Scale factor (original images are 31x23, scaled 10x to 310x230)

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 31 * SCALE,
    height: 25 * SCALE,
    frame: false,
    transparent: true,
    // titleBarOverlay: true,
    alwaysOnTop: true,
    resizable: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }

  });

  mainWindow.loadFile('index.html');

  // Handle minimize window IPC
  ipcMain.on('minimize-window', () => {
    mainWindow.minimize();
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
})