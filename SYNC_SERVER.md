# Cloud Sync Server Implementation Guide

## Overview

The Ceramic Planner Desktop app includes a built-in sync manager that communicates with a cloud backend. This guide explains how to implement the sync server.

## Architecture

```
┌─────────────────────────┐
│  Ceramic Planner        │
│  Desktop App            │
│  (Electron + React)     │
└────────────┬────────────┘
             │
             │ HTTP POST
             │ /api/sync
             │
┌────────────▼────────────┐
│  Sync Server            │
│  (Node.js/Express)      │
│  Database               │
└─────────────────────────┘
```

## Sync Flow

1. **Client initiates sync** - Every 5 minutes or on demand
2. **Send projects** - Client sends all local projects with metadata
3. **Server processes** - Merges with server data, handles conflicts
4. **Return results** - Server returns synced projects and conflicts
5. **Update client** - Client updates local database with server data

## API Endpoint

### POST /api/sync

**Request:**
```json
{
  "deviceId": "550e8400-e29b-41d4-a716-446655440000",
  "projects": [
    {
      "id": "project-uuid",
      "name": "Vase Project",
      "description": "Beautiful ceramic vase",
      "data": {
        "notes": "Glazed with blue...",
        "images": []
      },
      "createdAt": "2024-03-01T10:00:00Z",
      "updatedAt": "2024-03-09T15:30:00Z",
      "syncedAt": "2024-03-09T10:00:00Z"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "synced": [
    {
      "id": "project-uuid",
      "updatedAt": "2024-03-09T15:30:00Z",
      "version": 2
    }
  ],
  "conflicts": [
    {
      "projectId": "conflict-uuid",
      "clientVersion": 1,
      "serverVersion": 2,
      "resolution": "server_wins"
    }
  ],
  "timestamp": "2024-03-09T16:00:00Z"
}
```

## Example Implementation (Node.js + Express)

### 1. Setup Express Server

```typescript
import express from 'express'
import cors from 'cors'
import { Pool } from 'pg'

const app = express()
app.use(express.json())
app.use(cors())

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
})

// Sync endpoint
app.post('/api/sync', async (req, res) => {
  const { deviceId, projects } = req.body

  try {
    // Validate device
    const device = await getOrCreateDevice(deviceId)

    // Process each project
    const synced = []
    const conflicts = []

    for (const project of projects) {
      const result = await syncProject(device.id, project)
      if (result.conflict) {
        conflicts.push(result)
      } else {
        synced.push(result)
      }
    }

    res.json({
      success: true,
      synced,
      conflicts,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('Sync error:', error)
    res.status(500).json({ success: false, error: error.message })
  }
})

app.listen(3000, () => {
  console.log('Sync server running on port 3000')
})
```

### 2. Database Schema

```sql
-- Devices
CREATE TABLE devices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_sync_at TIMESTAMP
);

-- Projects
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id UUID NOT NULL REFERENCES devices(id),
  project_id TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  data JSONB,
  version INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(device_id, project_id)
);

-- Sync History
CREATE TABLE sync_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id UUID NOT NULL REFERENCES devices(id),
  synced_projects INTEGER,
  conflicts INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Conflicts
CREATE TABLE conflicts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id TEXT NOT NULL,
  device_id UUID REFERENCES devices(id),
  client_version INTEGER,
  server_version INTEGER,
  resolution TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. Sync Logic

```typescript
async function syncProject(deviceId: string, project: any) {
  const { id, name, description, data, updatedAt, syncedAt } = project

  // Get existing project from server
  const existing = await getProject(deviceId, id)

  if (!existing) {
    // New project - insert
    await insertProject(deviceId, {
      id,
      name,
      description,
      data,
      version: 1,
    })

    return {
      id,
      updatedAt,
      version: 1,
    }
  }

  // Check for conflicts
  if (existing.updated_at > syncedAt) {
    // Server has newer version
    return {
      projectId: id,
      conflict: true,
      clientVersion: 1,
      serverVersion: existing.version,
      resolution: 'server_wins', // or 'client_wins' or 'merge'
    }
  }

  // Update project
  const newVersion = existing.version + 1
  await updateProject(deviceId, id, {
    name,
    description,
    data,
    version: newVersion,
  })

  return {
    id,
    updatedAt,
    version: newVersion,
  }
}

async function getProject(deviceId: string, projectId: string) {
  const result = await pool.query(
    'SELECT * FROM projects WHERE device_id = $1 AND project_id = $2',
    [deviceId, projectId]
  )
  return result.rows[0]
}

async function insertProject(deviceId: string, project: any) {
  await pool.query(
    'INSERT INTO projects (device_id, project_id, name, description, data, version) VALUES ($1, $2, $3, $4, $5, $6)',
    [deviceId, project.id, project.name, project.description, JSON.stringify(project.data), project.version]
  )
}

async function updateProject(deviceId: string, projectId: string, updates: any) {
  await pool.query(
    'UPDATE projects SET name = $1, description = $2, data = $3, version = $4, updated_at = CURRENT_TIMESTAMP WHERE device_id = $5 AND project_id = $6',
    [updates.name, updates.description, JSON.stringify(updates.data), updates.version, deviceId, projectId]
  )
}
```

## Deployment

### Heroku
```bash
heroku create ceramic-planner-sync
heroku addons:create heroku-postgresql:hobby-dev
git push heroku main
```

### Docker
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3000
CMD ["node", "dist/server.js"]
```

### Environment Variables
```
DATABASE_URL=postgresql://user:password@localhost/ceramic_planner
NODE_ENV=production
PORT=3000
CORS_ORIGIN=https://app.ceramicplanner.com
```

## Security Considerations

1. **Authentication** - Add user authentication
   ```typescript
   app.post('/api/sync', authenticate, async (req, res) => {
     // Only sync user's own projects
   })
   ```

2. **Rate Limiting** - Prevent abuse
   ```typescript
   import rateLimit from 'express-rate-limit'
   
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000,
     max: 100
   })
   
   app.post('/api/sync', limiter, ...)
   ```

3. **Validation** - Validate all inputs
   ```typescript
   const syncSchema = z.object({
     deviceId: z.string().uuid(),
     projects: z.array(projectSchema)
   })
   ```

4. **Encryption** - Use HTTPS/TLS
   ```typescript
   import https from 'https'
   import fs from 'fs'
   
   const options = {
     key: fs.readFileSync('key.pem'),
     cert: fs.readFileSync('cert.pem')
   }
   
   https.createServer(options, app).listen(3000)
   ```

## Testing

### Unit Tests
```typescript
describe('syncProject', () => {
  it('should insert new project', async () => {
    const result = await syncProject('device-1', newProject)
    expect(result.version).toBe(1)
  })

  it('should detect conflicts', async () => {
    const result = await syncProject('device-1', conflictProject)
    expect(result.conflict).toBe(true)
  })
})
```

### Integration Tests
```typescript
describe('POST /api/sync', () => {
  it('should sync projects successfully', async () => {
    const response = await request(app)
      .post('/api/sync')
      .send({
        deviceId: 'test-device',
        projects: [testProject]
      })

    expect(response.status).toBe(200)
    expect(response.body.success).toBe(true)
  })
})
```

## Monitoring

### Logging
```typescript
import winston from 'winston'

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
})

logger.info('Sync completed', { deviceId, projectCount: projects.length })
```

### Metrics
```typescript
import prometheus from 'prom-client'

const syncCounter = new prometheus.Counter({
  name: 'sync_requests_total',
  help: 'Total sync requests'
})

const syncDuration = new prometheus.Histogram({
  name: 'sync_duration_seconds',
  help: 'Sync request duration'
})
```

## Next Steps

1. **Implement authentication** - Add user accounts and JWT
2. **Add conflict resolution** - Implement merge strategies
3. **Enable offline mode** - Queue syncs when offline
4. **Add webhooks** - Notify clients of changes
5. **Implement encryption** - End-to-end encryption for sensitive data
