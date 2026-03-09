import { ipcMain, app } from 'electron'
import { v4 as uuidv4 } from 'uuid'
import {
  getProjects,
  getProject,
  createProject as dbCreateProject,
  updateProject as dbUpdateProject,
  deleteProject as dbDeleteProject,
  getSetting,
  setSetting,
} from './database'

export function setupIpcHandlers() {
  // Projects
  ipcMain.handle('get-projects', () => {
    return getProjects()
  })

  ipcMain.handle('get-project', (_, id: string) => {
    return getProject(id)
  })

  ipcMain.handle('create-project', (_, data: any) => {
    const id = uuidv4()
    return dbCreateProject(id, data.name, data.description || '', data.data || {})
  })

  ipcMain.handle('update-project', (_, id: string, data: any) => {
    return dbUpdateProject(id, data.name, data.description || '', data.data || {})
  })

  ipcMain.handle('delete-project', (_, id: string) => {
    dbDeleteProject(id)
    return { success: true }
  })

  // Settings
  ipcMain.handle('get-settings', () => {
    return {
      deviceId: getSetting('deviceId'),
      lastSyncedAt: getSetting('lastSyncedAt'),
      autoSync: getSetting('autoSync') !== 'false',
      theme: getSetting('theme') || 'system',
    }
  })

  ipcMain.handle('update-settings', (_, settings: any) => {
    Object.entries(settings).forEach(([key, value]) => {
      setSetting(key, String(value))
    })
    return { success: true }
  })

  // App
  ipcMain.handle('get-app-version', () => {
    return {
      version: app.getVersion(),
      name: app.getName(),
    }
  })

  ipcMain.handle('check-for-updates', () => {
    // This will be handled by electron-updater
    return { checking: true }
  })

  ipcMain.handle('sync-projects', () => {
    // This will be called from the sync manager
    return { syncing: true }
  })

  ipcMain.handle('get-sync-status', () => {
    const projects = getProjects()
    return {
      isSyncing: false,
      lastSyncedAt: getSetting('lastSyncedAt'),
      projectsCount: projects.length,
    }
  })
}
