import { app, BrowserWindow, ipcMain, Menu } from 'electron'
import { autoUpdater } from 'electron-updater'
import path from 'path'
import { fileURLToPath } from 'url'
import { initializeDatabase } from './lib/database'
import { setupIpcHandlers } from './lib/ipc'
import { SyncManager } from './lib/sync'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

let mainWindow: BrowserWindow | null = null
let syncManager: SyncManager | null = null

const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
    },
  })

  const isDev = process.env.NODE_ENV === 'development'
  const url = isDev ? 'http://localhost:5173' : `file://${path.join(__dirname, '../renderer/index.html')}`

  mainWindow.loadURL(url)

  if (isDev) {
    mainWindow.webContents.openDevTools()
  }

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

const setupMenu = () => {
  const template = [
    {
      label: 'File',
      submenu: [
        {
          label: 'Exit',
          accelerator: 'CmdOrCtrl+Q',
          click: () => {
            app.quit()
          },
        },
      ],
    },
    {
      label: 'Edit',
      submenu: [
        { label: 'Undo', accelerator: 'CmdOrCtrl+Z', role: 'undo' as const },
        { label: 'Redo', accelerator: 'CmdOrCtrl+Y', role: 'redo' as const },
        { type: 'separator' as const },
        { label: 'Cut', accelerator: 'CmdOrCtrl+X', role: 'cut' as const },
        { label: 'Copy', accelerator: 'CmdOrCtrl+C', role: 'copy' as const },
        { label: 'Paste', accelerator: 'CmdOrCtrl+V', role: 'paste' as const },
      ],
    },
    {
      label: 'View',
      submenu: [
        { label: 'Reload', accelerator: 'CmdOrCtrl+R', role: 'reload' as const },
        { label: 'Toggle DevTools', accelerator: 'F12', role: 'toggleDevTools' as const },
      ],
    },
  ]

  const menu = Menu.buildFromTemplate(template as any)
  Menu.setApplicationMenu(menu)
}

app.on('ready', async () => {
  try {
    // Initialize database
    await initializeDatabase()

    // Setup IPC handlers
    setupIpcHandlers()

    // Initialize sync manager
    syncManager = new SyncManager()
    await syncManager.initialize()

    // Setup menu
    setupMenu()

    // Create window
    createWindow()

    // Check for updates
    autoUpdater.checkForUpdatesAndNotify()
  } catch (error) {
    console.error('Failed to initialize app:', error)
    app.quit()
  }
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow()
  }
})

// Handle app closing
app.on('before-quit', async () => {
  if (syncManager) {
    await syncManager.stop()
  }
})
