import Database from 'better-sqlite3'
import path from 'path'
import { app } from 'electron'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

let db: Database.Database | null = null

export function getDatabase(): Database.Database {
  if (!db) {
    throw new Error('Database not initialized')
  }
  return db
}

export async function initializeDatabase() {
  const dbPath = path.join(app.getPath('userData'), 'ceramic-planner.db')

  db = new Database(dbPath)

  // Enable foreign keys
  db.pragma('foreign_keys = ON')

  // Create tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      data TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      synced_at DATETIME
    );

    CREATE TABLE IF NOT EXISTS sync_metadata (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id TEXT NOT NULL,
      last_synced_at DATETIME,
      device_id TEXT NOT NULL,
      version INTEGER DEFAULT 1,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
      UNIQUE(project_id, device_id)
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_projects_updated_at ON projects(updated_at);
    CREATE INDEX IF NOT EXISTS idx_sync_metadata_project_id ON sync_metadata(project_id);
  `)

  console.log('Database initialized at:', dbPath)
}

export function getProjects() {
  const db = getDatabase()
  const stmt = db.prepare('SELECT * FROM projects ORDER BY updated_at DESC')
  const rows = stmt.all()
  return rows.map((row: any) => ({
    ...row,
    data: JSON.parse(row.data),
    createdAt: new Date(row.created_at),
    updatedAt: new Date(row.updated_at),
    syncedAt: row.synced_at ? new Date(row.synced_at) : null,
  }))
}

export function getProject(id: string) {
  const db = getDatabase()
  const stmt = db.prepare('SELECT * FROM projects WHERE id = ?')
  const row = stmt.get(id) as any
  if (!row) return null
  return {
    ...row,
    data: JSON.parse(row.data),
    createdAt: new Date(row.created_at),
    updatedAt: new Date(row.updated_at),
    syncedAt: row.synced_at ? new Date(row.synced_at) : null,
  }
}

export function createProject(id: string, name: string, description: string, data: any) {
  const db = getDatabase()
  const stmt = db.prepare(`
    INSERT INTO projects (id, name, description, data, created_at, updated_at)
    VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
  `)
  stmt.run(id, name, description, JSON.stringify(data))
  return getProject(id)
}

export function updateProject(id: string, name: string, description: string, data: any) {
  const db = getDatabase()
  const stmt = db.prepare(`
    UPDATE projects
    SET name = ?, description = ?, data = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `)
  stmt.run(name, description, JSON.stringify(data), id)
  return getProject(id)
}

export function deleteProject(id: string) {
  const db = getDatabase()
  const stmt = db.prepare('DELETE FROM projects WHERE id = ?')
  stmt.run(id)
}

export function getSyncMetadata(projectId: string, deviceId: string) {
  const db = getDatabase()
  const stmt = db.prepare('SELECT * FROM sync_metadata WHERE project_id = ? AND device_id = ?')
  return stmt.get(projectId, deviceId) as any
}

export function updateSyncMetadata(projectId: string, deviceId: string, version: number) {
  const db = getDatabase()
  const stmt = db.prepare(`
    INSERT INTO sync_metadata (project_id, device_id, last_synced_at, version)
    VALUES (?, ?, CURRENT_TIMESTAMP, ?)
    ON CONFLICT(project_id, device_id) DO UPDATE SET
      last_synced_at = CURRENT_TIMESTAMP,
      version = ?
  `)
  stmt.run(projectId, deviceId, version, version)
}

export function getSetting(key: string): string | null {
  const db = getDatabase()
  const stmt = db.prepare('SELECT value FROM settings WHERE key = ?')
  const row = stmt.get(key) as any
  return row ? row.value : null
}

export function setSetting(key: string, value: string) {
  const db = getDatabase()
  const stmt = db.prepare(`
    INSERT INTO settings (key, value)
    VALUES (?, ?)
    ON CONFLICT(key) DO UPDATE SET value = ?
  `)
  stmt.run(key, value, value)
}
