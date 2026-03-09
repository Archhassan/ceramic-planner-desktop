# Ceramic Planner Desktop

A professional desktop application for managing ceramic projects with cloud synchronization support.

## Features

- **Project Management**: Create, edit, and manage ceramic projects
- **Cloud Sync**: Automatic synchronization across multiple devices
- **Local Storage**: SQLite database for offline access
- **Cross-Platform**: Works on Windows, macOS, and Linux
- **Modern UI**: Built with React and Tailwind CSS
- **Auto-Updates**: Automatic app updates via electron-updater

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Desktop Framework**: Electron
- **Database**: SQLite (better-sqlite3)
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: TanStack React Query
- **Build Tool**: Vite

## Installation

### Prerequisites

- Node.js 16+ and npm/pnpm
- Git

### Setup

1. Clone the repository:
```bash
git clone https://github.com/yourusername/ceramic-planner-desktop.git
cd ceramic-planner-desktop
```

2. Install dependencies:
```bash
pnpm install
```

3. Start development:
```bash
pnpm dev
```

This will start both the Vite dev server and Electron app.

## Building

### Development Build

```bash
pnpm build
pnpm start
```

### Production Build

```bash
pnpm dist
```

This will create installers for Windows (.exe), macOS (.dmg), and Linux (.AppImage).

## Project Structure

```
ceramic-planner-desktop/
├── src/
│   ├── main.ts              # Electron main process
│   ├── preload.ts           # Electron preload script
│   ├── lib/
│   │   ├── database.ts      # SQLite database operations
│   │   ├── ipc.ts           # IPC handlers
│   │   └── sync.ts          # Cloud sync manager
│   └── renderer/            # React app
│       ├── App.tsx
│       ├── pages/
│       ├── components/
│       ├── hooks/
│       └── index.css
├── shared/
│   └── schema.ts            # Shared TypeScript types
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.ts
```

## Cloud Synchronization

The app includes a built-in sync manager that:

1. **Periodic Sync**: Automatically syncs every 5 minutes
2. **Device ID**: Each device gets a unique ID for tracking
3. **Metadata**: Tracks sync status and versions
4. **Conflict Resolution**: Handles conflicts between devices

To set up cloud sync, update the `syncUrl` in `src/lib/sync.ts`:

```typescript
private syncUrl: string = 'https://your-sync-server.com/sync'
```

## Settings

Settings are stored locally in SQLite and include:

- Device ID
- Last sync time
- Auto-sync preference
- Theme preference

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Support

For issues and feature requests, please create an issue on GitHub.

## Roadmap

- [ ] Cloud sync server implementation
- [ ] Collaborative editing
- [ ] File attachments
- [ ] Export to PDF
- [ ] Mobile app
- [ ] Web version
