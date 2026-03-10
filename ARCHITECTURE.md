# Ceramic Planner Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Ceramic Planner Desktop                   │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌─────────────────────────────────────────────────────┐    │
│  │           Main Process (Electron)                   │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────┐  │    │
│  │  │ App Lifecycle│  │ IPC Handlers │  │  Menus   │  │    │
│  │  └──────────────┘  └──────────────┘  └──────────┘  │    │
│  │                                                      │    │
│  │  ┌──────────────────────────────────────────────┐   │    │
│  │  │        System Services                       │   │    │
│  │  │  ┌──────────┐  ┌──────────┐  ┌───────────┐  │   │    │
│  │  │  │ Database │  │   Sync   │  │  Updates  │  │   │    │
│  │  │  │ (SQLite) │  │ (Cloud)  │  │ (Auto)    │  │   │    │
│  │  │  └──────────┘  └──────────┘  └───────────┘  │   │    │
│  │  └──────────────────────────────────────────────┘   │    │
│  └─────────────────────────────────────────────────────┘    │
│                           ▲                                   │
│                           │ IPC Bridge                        │
│                           ▼                                   │
│  ┌─────────────────────────────────────────────────────┐    │
│  │         Renderer Process (React)                    │    │
│  │  ┌──────────────────────────────────────────────┐   │    │
│  │  │         Application UI                       │   │    │
│  │  │  ┌──────────┐  ┌──────────┐  ┌───────────┐  │   │    │
│  │  │  │   Home   │  │ Editor   │  │ Settings  │  │   │    │
│  │  │  │  Page    │  │  Page    │  │   Page    │  │   │    │
│  │  │  └──────────┘  └──────────┘  └───────────┘  │   │    │
│  │  └──────────────────────────────────────────────┘   │    │
│  │                                                      │    │
│  │  ┌──────────────────────────────────────────────┐   │    │
│  │  │      UI Components & Hooks                   │   │    │
│  │  │  ┌──────────┐  ┌──────────┐  ┌───────────┐  │   │    │
│  │  │  │ shadcn   │  │ React    │  │ TanStack  │  │   │    │
│  │  │  │   UI     │  │  Query   │  │  Query    │  │   │    │
│  │  │  └──────────┘  └──────────┘  └───────────┘  │   │    │
│  │  └──────────────────────────────────────────────┘   │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                               │
└─────────────────────────────────────────────────────────────┘
                           ▼
        ┌──────────────────────────────────────┐
        │   Cloud Sync Server (Optional)       │
        │   - Project synchronization          │
        │   - Conflict resolution              │
        │   - Multi-device support             │
        └──────────────────────────────────────┘
```

## Process Architecture

### Main Process

The Electron main process handles:

1. **Application Lifecycle**
   - App initialization
   - Window management
   - App events (ready, activate, quit)

2. **System Integration**
   - File system access
   - Native menus
   - System tray (optional)
   - Auto-updates

3. **Data Management**
   - SQLite database operations
   - Local file storage
   - Settings persistence

4. **Background Services**
   - Cloud sync manager
   - Auto-update checker
   - Periodic tasks

### Renderer Process

The React renderer handles:

1. **User Interface**
   - Project list (Home page)
   - Project editor (Editor page)
   - Settings page
   - Dialogs and modals

2. **State Management**
   - TanStack React Query for server state
   - React hooks for local state
   - Context API for global state

3. **User Interactions**
   - Form handling
   - Navigation
   - Real-time updates
   - Error handling

### IPC Communication

Secure communication between processes:

```typescript
// Main Process (Handler)
ipcMain.handle('get-projects', () => {
  return getProjects()
})

// Renderer Process (Caller)
const projects = await window.electronAPI.getProjects()
```

## Data Flow

### Project Creation

```
User Input
    ↓
React Component (Home.tsx)
    ↓
useCreateProject Hook
    ↓
IPC: window.electronAPI.createProject()
    ↓
Main Process: ipcMain.handle('create-project')
    ↓
Database: createProject()
    ↓
SQLite: INSERT INTO projects
    ↓
Return to Renderer
    ↓
React Query: Invalidate cache
    ↓
UI Update
```

### Cloud Sync

```
Sync Manager (5-minute interval)
    ↓
Get all projects from database
    ↓
Prepare sync payload
    ↓
HTTP POST to sync server
    ↓
Server processes and returns results
    ↓
Update sync metadata
    ↓
Save last sync time
    ↓
Notify renderer (IPC event)
    ↓
UI shows sync status
```

## Database Schema

### Projects Table
```sql
projects {
  id: TEXT PRIMARY KEY,
  name: TEXT,
  description: TEXT,
  data: TEXT (JSON),
  created_at: DATETIME,
  updated_at: DATETIME,
  synced_at: DATETIME
}
```

### Sync Metadata Table
```sql
sync_metadata {
  id: INTEGER PRIMARY KEY,
  project_id: TEXT FOREIGN KEY,
  last_synced_at: DATETIME,
  device_id: TEXT,
  version: INTEGER,
  UNIQUE(project_id, device_id)
}
```

### Settings Table
```sql
settings {
  key: TEXT PRIMARY KEY,
  value: TEXT
}
```

## Component Hierarchy

```
App
├── Router
│   ├── Home
│   │   ├── Header
│   │   ├── SearchBar
│   │   ├── ProjectGrid
│   │   │   └── ProjectCard (multiple)
│   │   └── CreateProjectDialog
│   └── Editor
│       ├── Header
│       ├── EditorPanel
│       │   ├── ProjectDetails
│       │   └── NotesEditor
│       └── InfoSidebar
└── Toaster (global)
```

## State Management

### React Query (Server State)
```typescript
// Projects list
useProjects() // Fetches and caches projects

// Single project
useProject(id) // Fetches single project

// Mutations
useCreateProject() // Create new project
useUpdateProject() // Update project
useDeleteProject() // Delete project
```

### React Hooks (Local State)
```typescript
// Page navigation
useState('home' | 'editor')

// Form inputs
useState(projectName)
useState(projectDescription)

// UI state
useState(isLoading)
useState(error)
```

## Sync Manager

### Initialization
1. Load device ID from settings (or create new)
2. Load last sync time
3. Start periodic sync timer (5 minutes)
4. Perform initial sync

### Sync Process
1. Get all projects from database
2. Prepare payload with project data and metadata
3. POST to sync server
4. Handle response (synced/conflicts)
5. Update local sync metadata
6. Notify renderer of sync completion

### Conflict Resolution
- **Server wins**: Server version overwrites client
- **Client wins**: Client version overwrites server
- **Merge**: Combine both versions (future feature)

## Error Handling

### Database Errors
```typescript
try {
  const projects = getProjects()
} catch (error) {
  logger.error('Database error:', error)
  showErrorToast('Failed to load projects')
}
```

### Sync Errors
```typescript
try {
  await sync()
} catch (error) {
  logger.error('Sync error:', error)
  // Retry on next interval
  // Show warning to user
}
```

### IPC Errors
```typescript
try {
  const result = await window.electronAPI.getProjects()
} catch (error) {
  logger.error('IPC error:', error)
  showErrorToast('Communication error')
}
```

## Performance Considerations

### Database
- Use indexes on frequently queried columns
- Batch operations when possible
- Implement pagination for large datasets

### Sync
- Compress data before sending
- Implement delta sync (only changes)
- Queue syncs when offline

### UI
- Virtualize long lists
- Lazy load components
- Debounce search input
- Memoize expensive computations

## Security

### IPC Security
- Context isolation enabled
- Preload script validates all IPC calls
- No direct Node.js access from renderer

### Database Security
- SQLite file encrypted at rest (optional)
- SQL injection prevention via parameterized queries
- Input validation on all data

### Network Security
- HTTPS for all sync requests
- JWT token authentication (optional)
- CORS validation

## Extensibility

### Adding New Features

1. **Add database table** (if needed)
2. **Create IPC handler** in main process
3. **Create React component** in renderer
4. **Add React hook** for data fetching
5. **Update sync logic** if needed

### Adding New Pages

1. Create component in `src/renderer/pages/`
2. Add route in `App.tsx`
3. Add navigation in UI
4. Implement hooks for data

## Deployment

### Development
```bash
pnpm dev
```

### Production Build
```bash
pnpm build
pnpm dist
```

### Distribution
- Windows: `.exe` installer + portable
- macOS: `.dmg` + `.zip`
- Linux: `.AppImage` + `.deb`

## Future Improvements

1. **Collaborative Editing** - Real-time collaboration
2. **File Attachments** - Upload images/files
3. **Advanced Search** - Full-text search
4. **Offline Mode** - Better offline support
5. **Mobile App** - iOS/Android versions
6. **Web Version** - Browser-based access
7. **Plugins** - Extension system
8. **Themes** - Custom themes support
