# Ceramic Planner - User Guide

## Welcome to Ceramic Planner! 🎨

Ceramic Planner is a professional desktop application for managing your ceramic projects. This guide will help you get the most out of the app.

## Table of Contents

1. [Getting Started](#getting-started)
2. [Creating Projects](#creating-projects)
3. [Managing Projects](#managing-projects)
4. [Editing Projects](#editing-projects)
5. [Cloud Sync](#cloud-sync)
6. [Tips & Tricks](#tips--tricks)
7. [Troubleshooting](#troubleshooting)

## Getting Started

### Installation

1. Download the installer for your operating system:
   - **Windows**: `ceramic-planner-setup.exe`
   - **macOS**: `ceramic-planner.dmg`
   - **Linux**: `ceramic-planner.AppImage`

2. Run the installer and follow the prompts

3. Launch Ceramic Planner from your applications

### First Launch

When you first open Ceramic Planner:
- A database is created to store your projects
- A unique device ID is generated for cloud sync
- The app is ready to use!

## Creating Projects

### New Project

1. Click the **"New Project"** button in the top-right
2. A dialog appears with two fields:
   - **Project Name** (required) - Give your project a descriptive name
   - **Description** (optional) - Add details about the project

3. Click **"Create"** to save

### Example Projects

- **Vase Collection** - A series of decorative vases
- **Tableware Set** - Plates, bowls, and cups
- **Sculpture Series** - Large ceramic sculptures
- **Experimental Glazes** - Testing new glaze recipes

## Managing Projects

### Project List

The home screen shows all your projects in a grid view:

- **Project Card** displays:
  - Project name
  - Description
  - Creation date
  - Last modified date
  - Action buttons

### Search Projects

1. Use the search box at the top
2. Type project name or description
3. Results filter in real-time
4. Clear search to see all projects

### Sort Projects

Projects are automatically sorted by:
- **Most Recent** - Recently modified projects appear first
- **Oldest** - Oldest projects appear last

## Editing Projects

### Open Project

1. Click **"Edit"** button on any project card
2. The project editor opens

### Project Editor

The editor has three sections:

#### 1. Project Details
- **Project Name** - Edit the project name
- **Description** - Update the description

#### 2. Notes
- Large text area for detailed notes
- Use for:
  - Glaze recipes
  - Firing temperatures
  - Techniques used
  - References and inspiration

#### 3. Project Info (Right Sidebar)
- **Created** - Project creation date
- **Last Updated** - When project was last modified
- **Last Synced** - When project was last synced to cloud

### Save Changes

1. Edit any field
2. Click **"Save"** button
3. Changes are saved locally
4. Project is marked for cloud sync

### Return to List

Click **"Back"** button to return to project list

## Cloud Sync

### What is Cloud Sync?

Cloud sync automatically backs up your projects to the cloud:
- **Automatic**: Syncs every 5 minutes
- **Multi-device**: Access projects from any device
- **Secure**: Your data is encrypted and secure
- **Offline**: Works offline, syncs when online

### Manual Sync

To sync immediately:
1. Click **"Sync"** button in the header
2. Wait for sync to complete
3. Sync status appears in the header

### Sync Status

The sync button shows:
- **Idle**: No sync in progress
- **Syncing**: Currently syncing
- **Error**: Sync failed (will retry)

### Sync Settings

To configure sync (coming soon):
1. Open Settings
2. Go to "Sync" tab
3. Adjust sync interval
4. Enable/disable auto-sync

## Tips & Tricks

### Keyboard Shortcuts

- **Ctrl+N** - New project
- **Ctrl+S** - Save project
- **Ctrl+F** - Search projects
- **Escape** - Close dialog
- **Enter** - Submit form

### Organizing Projects

**Use descriptive names:**
- ✅ "Blue Glaze Experiment - March 2024"
- ❌ "Project 1"

**Use descriptions for context:**
- Glaze type and colors
- Firing temperature
- Inspiration source
- Intended use

**Use notes for details:**
- Step-by-step process
- Material list
- Lessons learned
- Next steps

### Backup Strategy

1. **Local backup**: App stores data locally
2. **Cloud backup**: Enable cloud sync
3. **Manual export**: Export projects (coming soon)

### Performance Tips

- Keep project names concise
- Archive old projects (coming soon)
- Clear search regularly
- Restart app if slow

## Troubleshooting

### App won't start

**Solution:**
1. Restart your computer
2. Reinstall the app
3. Contact support

### Projects not saving

**Solution:**
1. Check disk space
2. Verify write permissions
3. Restart the app
4. Check error logs

### Sync not working

**Solution:**
1. Check internet connection
2. Verify sync is enabled in settings
3. Click "Sync" button manually
4. Check firewall settings

### Database corrupted

**Solution:**
1. Close the app
2. Delete the database file:
   - **Windows**: `%APPDATA%\Ceramic Planner\ceramic-planner.db`
   - **macOS**: `~/.config/Ceramic Planner/ceramic-planner.db`
   - **Linux**: `~/.config/Ceramic Planner/ceramic-planner.db`
3. Restart the app
4. Database will be recreated

### Slow performance

**Solution:**
1. Close other applications
2. Restart the app
3. Check available disk space
4. Update to latest version

## Advanced Features (Coming Soon)

- 📎 **File Attachments** - Attach images and documents
- 🏷️ **Tags** - Organize projects with tags
- 📊 **Statistics** - Track project progress
- 🔍 **Advanced Search** - Search by date, tag, etc.
- 📤 **Export** - Export projects to PDF
- 🎨 **Themes** - Customize appearance
- 👥 **Collaboration** - Share projects with team

## Data Privacy

### What Data We Collect

- Project names and descriptions
- Project notes and data
- Device ID (for sync)
- Last sync timestamp

### What We Don't Collect

- Personal information
- Usage analytics
- Browsing history
- System information

### Data Security

- Data stored locally in SQLite database
- Optional cloud sync with encryption
- No third-party data sharing
- Full data ownership

## Getting Help

### Documentation

- [Quick Start Guide](./QUICK_START.md)
- [Setup Guide](./SETUP.md)
- [Architecture Guide](./ARCHITECTURE.md)

### Support

- **GitHub Issues**: Report bugs and request features
- **GitHub Discussions**: Ask questions and share ideas
- **Email**: support@ceramicplanner.com

### Community

- Join our community chat
- Share your projects
- Get tips from other users
- Contribute to development

## Feedback

We'd love to hear from you!

- What features would you like?
- What's working well?
- What needs improvement?
- Any bugs to report?

Please share your feedback:
1. Open GitHub Issues
2. Join GitHub Discussions
3. Email us directly

## Updates

### Checking for Updates

The app automatically checks for updates:
- Updates are downloaded in background
- Notification appears when ready to install
- Install at your convenience

### Manual Update Check

1. Open menu (coming soon)
2. Click "Check for Updates"
3. Follow prompts to update

### Update Frequency

- Bug fixes: As needed
- New features: Monthly
- Major releases: Quarterly

## Conclusion

Congratulations! You're now ready to use Ceramic Planner. Start creating projects and organizing your ceramic work!

**Happy planning! 🎨**

---

**Need help?** Check the [Quick Start Guide](./QUICK_START.md) or contact support.
