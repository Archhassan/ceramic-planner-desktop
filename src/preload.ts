import { contextBridge, ipcRenderer } from 'electron'

const electronAPI = {
  // Projects
  getProjects: () => ipcRenderer.invoke('get-projects'),
  getProject: (id: string) => ipcRenderer.invoke('get-project', id),
  createProject: (data: any) => ipcRenderer.invoke('create-project', data),
  updateProject: (id: string, data: any) => ipcRenderer.invoke('update-project', id, data),
  deleteProject: (id: string) => ipcRenderer.invoke('delete-project', id),

  // Sync
  syncProjects: () => ipcRenderer.invoke('sync-projects'),
  getSyncStatus: () => ipcRenderer.invoke('get-sync-status'),
  onSyncStatusChange: (callback: (status: any) => void) => {
    ipcRenderer.on('sync-status-changed', (_, status) => callback(status))
  },

  // Settings
  getSettings: () => ipcRenderer.invoke('get-settings'),
  updateSettings: (settings: any) => ipcRenderer.invoke('update-settings', settings),

  // App
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  checkForUpdates: () => ipcRenderer.invoke('check-for-updates'),
  onUpdateAvailable: (callback: (info: any) => void) => {
    ipcRenderer.on('update-available', (_, info) => callback(info))
  },
}

contextBridge.exposeInMainWorld('electronAPI', electronAPI)

declare global {
  interface Window {
    electronAPI: typeof electronAPI
  }
}
