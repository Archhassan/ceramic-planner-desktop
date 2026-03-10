# Ceramic Planner Desktop - Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Development Mode

Start both the Vite dev server and Electron app:

```bash
pnpm dev
```

The app will open automatically with hot-reload enabled.

### 3. Build for Production

```bash
pnpm build
pnpm dist
```

This creates installers in the `dist` folder.

## Architecture

### Main Process (Electron)
- `src/main.ts` - App entry point
- `src/preload.ts` - Secure IPC bridge
- `src/lib/database.ts` - SQLite operations
- `src/lib/sync.ts` - Cloud sync manager
- `src/lib/ipc.ts` - IPC handlers

### Renderer Process (React)
- `src/renderer/App.tsx` - Main React component
- `src/renderer/pages/` - Page components
- `src/renderer/components/` - Reusable UI components
- `src/renderer/hooks/` - Custom React hooks

### Shared Code
- `shared/schema.ts` - TypeScript types

## Database Schema

### projects table
```sql
CREATE TABLE projects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  data TEXT NOT NULL,  -- JSON data
  created_at DATETIME,
  updated_at DATETIME,
  synced_at DATETIME
);
```

### sync_metadata table
```sql
CREATE TABLE sync_metadata (
  id INTEGER PRIMARY KEY,
  project_id TEXT NOT NULL,
  last_synced_at DATETIME,
  device_id TEXT NOT NULL,
  version INTEGER,
  UNIQUE(project_id, device_id)
);
```

### settings table
```sql
CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
```

## Cloud Sync Setup

The app includes a built-in sync manager that:

1. **Stores a unique device ID** - Identifies each device
2. **Tracks sync metadata** - Knows when each project was last synced
3. **Periodic sync** - Syncs every 5 minutes automatically
4. **Conflict resolution** - Uses version numbers to handle conflicts

### To Enable Cloud Sync:

1. Update the sync URL in `src/lib/sync.ts`:
```typescript
private syncUrl: string = 'https://your-api.com/sync'
```

2. Implement a backend endpoint that accepts:
```json
{
  "deviceId": "uuid",
  "projects": [
    {
      "id": "uuid",
      "name": "Project Name",
      "data": {},
      "lastSyncedAt": "2024-03-09T12:00:00Z"
    }
  ]
}
```

3. The endpoint should return:
```json
{
  "success": true,
  "synced": ["project-id-1", "project-id-2"],
  "conflicts": []
}
```

## IPC API

The preload script exposes these methods to the renderer:

### Projects
- `getProjects()` - Get all projects
- `getProject(id)` - Get single project
- `createProject(data)` - Create new project
- `updateProject(id, data)` - Update project
- `deleteProject(id)` - Delete project

### Sync
- `syncProjects()` - Force sync
- `getSyncStatus()` - Get sync status
- `onSyncStatusChange(callback)` - Listen for sync changes

### Settings
- `getSettings()` - Get all settings
- `updateSettings(settings)` - Update settings

### App
- `getAppVersion()` - Get app version
- `checkForUpdates()` - Check for updates
- `onUpdateAvailable(callback)` - Listen for updates

## File Structure

```
ceramic-planner-desktop/
├── src/
│   ├── main.ts                    # Electron main process
│   ├── preload.ts                 # IPC bridge
│   ├── lib/
│   │   ├── database.ts            # SQLite operations
│   │   ├── ipc.ts                 # IPC handlers
│   │   └── sync.ts                # Cloud sync
│   └── renderer/                  # React app
│       ├── App.tsx
│       ├── main.tsx
│       ├── index.css
│       ├── index.html
│       ├── pages/
│       │   ├── Home.tsx           # Project list
│       │   └── Editor.tsx         # Project editor
│       ├── components/
│       │   ├── CreateProjectDialog.tsx
│       │   └── ui/                # shadcn/ui components
│       ├── hooks/
│       │   ├── useProjects.ts
│       │   └── useToast.ts
│       └── lib/
│           └── utils.ts
├── shared/
│   └── schema.ts                  # Shared types
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
└── README.md
```

## Development Tips

### Hot Reload
- Changes to React components auto-reload
- Changes to main process require manual restart (Ctrl+R in app)

### Debugging
- Main process: Use Chrome DevTools (F12)
- Renderer: DevTools opens automatically in dev mode

### Database
- SQLite file stored in `~/.config/Ceramic Planner/ceramic-planner.db` (Linux/Mac)
- Or `%APPDATA%\Ceramic Planner\ceramic-planner.db` (Windows)

## Building for Distribution

### Windows
```bash
pnpm dist
```
Creates `.exe` installer and portable `.exe`

### macOS
```bash
pnpm dist
```
Creates `.dmg` and `.zip` files

### Linux
```bash
pnpm dist
```
Creates `.AppImage` and `.deb` files

## Troubleshooting

### App won't start
1. Delete `node_modules` and reinstall: `pnpm install`
2. Clear Vite cache: `rm -rf dist`
3. Check logs in console

### Database errors
1. Ensure write permissions to `~/.config/Ceramic Planner/`
2. Delete `ceramic-planner.db` to reset database
3. Check SQLite version compatibility

### Sync not working
1. Check network connectivity
2. Verify sync URL is correct
3. Check browser console for errors

## Next Steps

1. **Implement backend sync server** - Create API endpoint for sync
2. **Add authentication** - Secure sync with user accounts
3. **Add more features** - File attachments, collaboration, etc.
4. **Publish to app stores** - Windows Store, Mac App Store, etc.

## Support

For issues and questions:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Include error logs and reproduction steps
