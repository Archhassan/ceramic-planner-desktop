import { v4 as uuidv4 } from 'uuid'
import { BrowserWindow } from 'electron'
import {
  getProjects,
  getSyncMetadata,
  updateSyncMetadata,
  getSetting,
  setSetting,
} from './database'

export interface SyncStatus {
  isSyncing: boolean
  lastSyncedAt: Date | null
  error: string | null
  projectsCount: number
}

export class SyncManager {
  private syncInterval: NodeJS.Timeout | null = null
  private isSyncing = false
  private lastSyncedAt: Date | null = null
  private deviceId: string
  private syncUrl: string = 'https://api.ceramicplanner.com/sync' // Replace with your sync server

  constructor() {
    this.deviceId = this.getOrCreateDeviceId()
  }

  async initialize() {
    // Load last sync time from settings
    const lastSyncStr = getSetting('lastSyncedAt')
    if (lastSyncStr) {
      this.lastSyncedAt = new Date(lastSyncStr)
    }

    // Start periodic sync (every 5 minutes)
    this.startPeriodicSync()

    console.log('SyncManager initialized with device ID:', this.deviceId)
  }

  private getOrCreateDeviceId(): string {
    let deviceId = getSetting('deviceId')
    if (!deviceId) {
      deviceId = uuidv4()
      setSetting('deviceId', deviceId)
    }
    return deviceId
  }

  private startPeriodicSync() {
    this.syncInterval = setInterval(() => {
      this.sync().catch(console.error)
    }, 5 * 60 * 1000) // 5 minutes

    // Sync immediately on startup
    this.sync().catch(console.error)
  }

  async sync(): Promise<void> {
    if (this.isSyncing) {
      console.log('Sync already in progress')
      return
    }

    this.isSyncing = true
    this.notifyStatus()

    try {
      const projects = getProjects()

      // Prepare sync payload
      const payload = {
        deviceId: this.deviceId,
        projects: projects.map((project) => ({
          ...project,
          lastSyncedAt: getSyncMetadata(project.id, this.deviceId)?.last_synced_at,
        })),
      }

      // Send to sync server
      const response = await fetch(this.syncUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error(`Sync failed with status ${response.status}`)
      }

      const result = await response.json()

      // Update sync metadata for each project
      for (const project of projects) {
        updateSyncMetadata(project.id, this.deviceId, project.version || 1)
      }

      this.lastSyncedAt = new Date()
      setSetting('lastSyncedAt', this.lastSyncedAt.toISOString())

      console.log('Sync completed successfully')
    } catch (error) {
      console.error('Sync error:', error)
    } finally {
      this.isSyncing = false
      this.notifyStatus()
    }
  }

  async stop() {
    if (this.syncInterval) {
      clearInterval(this.syncInterval)
      this.syncInterval = null
    }
  }

  getStatus(): SyncStatus {
    const projects = getProjects()
    return {
      isSyncing: this.isSyncing,
      lastSyncedAt: this.lastSyncedAt,
      error: null,
      projectsCount: projects.length,
    }
  }

  private notifyStatus() {
    const mainWindow = BrowserWindow.getAllWindows()[0]
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send('sync-status-changed', this.getStatus())
    }
  }

  async forceSyncNow(): Promise<void> {
    await this.sync()
  }
}
