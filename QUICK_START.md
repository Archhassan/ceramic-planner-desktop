# Ceramic Planner - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites
- Node.js 16+ ([Download](https://nodejs.org/))
- pnpm 8+ (`npm install -g pnpm`)
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/ceramic-planner-desktop.git
cd ceramic-planner-desktop
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Start the app**
```bash
pnpm dev
```

The app will open automatically! 🎉

## 📝 Basic Usage

### Create a Project
1. Click **"New Project"** button
2. Enter project name and description
3. Click **"Create"**

### Edit a Project
1. Click **"Edit"** on any project card
2. Update name, description, and notes
3. Click **"Save"**

### Delete a Project
1. Click the **trash icon** on any project card
2. Confirm deletion

### Search Projects
1. Use the search box at the top
2. Type project name or description
3. Results filter in real-time

## 🔄 Cloud Sync

The app automatically syncs every 5 minutes. To sync manually:
1. Click the **"Sync"** button in the header
2. Wait for sync to complete

**Note:** Cloud sync requires a backend server. See [SYNC_SERVER.md](./SYNC_SERVER.md) for setup.

## ⚙️ Settings

Access settings from the menu (coming soon):
- Theme (Light/Dark)
- Auto-sync interval
- Notifications

## 📦 Build for Distribution

### Create Installer
```bash
pnpm dist
```

This creates installers in the `dist` folder for:
- **Windows**: `.exe` installer and portable version
- **macOS**: `.dmg` disk image
- **Linux**: `.AppImage` and `.deb` package

### Install from Installer
- **Windows**: Run `.exe` file
- **macOS**: Open `.dmg` and drag to Applications
- **Linux**: Run `.AppImage` or install `.deb`

## 🐛 Troubleshooting

### App won't start
```bash
# Clear cache and reinstall
rm -rf node_modules dist
pnpm install
pnpm dev
```

### Database errors
```bash
# Reset database
rm ~/.config/Ceramic\ Planner/ceramic-planner.db
# Or on Windows: %APPDATA%\Ceramic Planner\ceramic-planner.db
```

### Sync not working
1. Check internet connection
2. Verify sync server URL in `.env`
3. Check browser console (F12) for errors

## 📚 Learn More

- [Full Setup Guide](./SETUP.md)
- [Architecture Overview](./ARCHITECTURE.md)
- [Cloud Sync Server Guide](./SYNC_SERVER.md)
- [Contributing Guide](./CONTRIBUTING.md)

## 🤝 Need Help?

- Check [GitHub Issues](https://github.com/yourusername/ceramic-planner-desktop/issues)
- Create a new issue with details
- Join our community chat

## 🎯 Next Steps

1. **Customize**: Edit colors and fonts in `src/renderer/index.css`
2. **Add Features**: Check [CONTRIBUTING.md](./CONTRIBUTING.md)
3. **Deploy**: Set up cloud sync server
4. **Share**: Distribute to team members

## 📋 Common Tasks

### Change App Name
Edit `package.json`:
```json
{
  "name": "my-ceramic-app",
  "build": {
    "productName": "My Ceramic App"
  }
}
```

### Change App Icon
Replace icon files in `assets/` folder

### Change Default Window Size
Edit `src/main.ts`:
```typescript
mainWindow = new BrowserWindow({
  width: 1400,  // Change width
  height: 900,  // Change height
})
```

### Add Custom Fonts
Edit `src/renderer/index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;700&display=swap" rel="stylesheet">
```

Then update `tailwind.config.ts`:
```typescript
fontFamily: {
  sans: ['Your Font', ...defaultTheme.fontFamily.sans],
}
```

## 🚀 Deployment

### GitHub Pages (Web Version)
```bash
pnpm build
# Deploy dist/renderer to GitHub Pages
```

### Electron Auto-Update
1. Set up update server
2. Configure in `src/main.ts`
3. Users get automatic updates

### App Stores
- **Windows Store**: [Submit to Microsoft Store](https://partner.microsoft.com/en-us/dashboard)
- **Mac App Store**: [Submit to Apple](https://appstore.apple.com/)
- **Linux**: Publish to Flathub, Snap Store

## 💡 Tips & Tricks

### Hot Reload
- Changes to React code auto-reload
- Changes to main process require manual restart (Ctrl+R)

### Debug Mode
```bash
DEBUG=ceramic-planner:* pnpm dev
```

### Database Inspection
Use SQLite Browser to inspect `ceramic-planner.db`

### Performance Monitoring
Check DevTools (F12) → Performance tab

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/ceramic-planner-desktop/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/ceramic-planner-desktop/discussions)
- **Email**: support@ceramicplanner.com

---

**Happy planning! 🎨**
