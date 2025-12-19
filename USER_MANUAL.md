# Steal UI - User Manual

Welcome to Steal UI, your complete video downloading and media management solution! This manual will guide you through all features and functionalities of the application.

## 📖 Table of Contents

1. [Getting Started](#getting-started)
2. [Login & Registration](#login--registration)
3. [Dashboard Overview](#dashboard-overview)
4. [Downloading Videos](#downloading-videos)
5. [Managing Downloads](#managing-downloads)
6. [Music Player](#music-player)
7. [User Management (Admin)](#user-management-admin)
8. [Tips & Tricks](#tips--tricks)
9. [Troubleshooting](#troubleshooting)
10. [FAQ](#faq)

---

## 🚀 Getting Started

### System Requirements
- Modern web browser (Chrome, Firefox, Safari, or Edge)
- Internet connection
- JavaScript enabled

### Accessing the Application
1. Open your web browser
2. Navigate to `http://localhost:1500` (or your deployed URL)
3. You'll be redirected to the login page

---

## 🔐 Login & Registration

### Creating a New Account

1. **Navigate to Sign Up**
   - On the login page, click "Sign up here" at the bottom
   
2. **Fill in Your Details**
   - **Name**: Your first name
   - **Surname**: Your last name
   - **Email**: Valid email address
   - **Username**: Choose a unique username (3-20 characters)
   - **Password**: Secure password (minimum 4 characters)
   - **Confirm Password**: Re-enter your password
   - **Role**: Select your role (typically "User" for new accounts)

3. **Submit Registration**
   - Click the "Sign Up" button
   - You'll see a success message
   - Automatically redirected to login page

### Logging In

1. **Enter Credentials**
   - Username: Your registered username
   - Password: Your password

2. **Sign In**
   - Click "Sign In" button or press Enter
   - Wait for authentication (button shows "Signing in...")
   - On success, you'll be redirected to the dashboard

### Logging Out
- Click the "Logout" button in any page header
- Confirm logout in the dialog
- You'll be returned to the login page

---

## 🏠 Dashboard Overview

The Dashboard is your central hub for all features.

### Dashboard Cards

**1. Download Videos Card** (Blue)
- Click "Start Downloading" to download videos
- Accessible by all users

**2. My Downloads Card** (Green)
- Click "View Downloads" to see your download history
- Track all your downloaded videos

**3. Music Player Card** (Purple)
- Click "Open Player" to access the music player
- Play your downloaded audio files

**4. User Management Card** (Orange)
- Only visible to Admins and SuperAdmins
- Click "Manage Users" to access user administration

**5. Statistics Card** (Gray)
- View total downloads count
- See pending downloads

### User Profile
- Top-right corner shows your name, role, and avatar
- Avatar displays the first letter of your name

---

## 📥 Downloading Videos

### Single Video Download

1. **Navigate to Downloader**
   - Click "Download Videos" card on dashboard
   - Or use the "Start Downloading" button

2. **Single Link Tab** (Default)
   - Enter a YouTube video URL in the input field
   - Click "Add Link" button
   - The link appears in the queue below

3. **Add Multiple Links**
   - Repeat the process to add more videos
   - Each link appears as a separate card in the queue

### Bulk Download from File

1. **Upload File Tab**
   - Click "Upload File" tab at the top

2. **Prepare Your File**
   - Create a `.txt` file
   - Add one YouTube URL per line
   - Example:
     ```
     https://www.youtube.com/watch?v=video1
     https://www.youtube.com/watch?v=video2
     https://www.youtube.com/watch?v=video3
     ```

3. **Upload**
   - Drag and drop file onto the upload area
   - Or click to browse and select file
   - Only `.txt` files are accepted

4. **Process File**
   - Click "Process File" button
   - All valid links are added to the queue

### Managing Download Queue

**Review Links**
- All queued links appear as cards below
- Each card shows the video icon and full URL

**Remove Links**
- Click the red "Remove" button on any link card
- Link is immediately removed from queue

**Start Downloads**
- Once satisfied with your queue, click "Download All"
- System begins downloading all videos
- You'll see a success message

**Navigate Away**
- Click "Back to Dashboard" to return home
- Or use "Logout" to sign out

---

## 📊 Managing Downloads

### Viewing Download History

1. **Access History**
   - Click "My Downloads" card on dashboard
   - Opens the downloads history page

2. **Table Overview**
   The table displays:
   - **ID**: Unique download identifier
   - **Video Title**: Name of the video
   - **URL**: Clickable link to original video
   - **Download Date**: When video was downloaded
   - **Status**: Current download status

3. **Status Indicators**
   - **Completed** (Green): Download finished successfully
   - **Pending** (Orange): Download in progress
   - **Failed** (Red): Download encountered an error

### Sorting Table

- Click any column header to sort
- Click again to reverse sort order
- Default sort: Most recent first

### Deleting Downloads

**Delete Single Download**
1. Find the download record
2. Click the red trash icon in the Actions column
3. Confirm deletion
4. Record is removed

**Clear All History**
1. Click "Clear All" button (top-right of card)
2. Confirm you want to delete all records
3. All downloads are removed
4. Empty state appears

### Empty State
- When no downloads exist, you'll see:
  - "No downloads yet" message
  - "Start Downloading" button
  - Click to navigate to downloader

---

## 🎵 Music Player

The Music Player is a professional audio player for your downloaded music files.

### Accessing Music Player

1. **From Dashboard**
   - Click "Music Player" card
   - Click "Open Player" button

2. **Direct URL**
   - Navigate to `/music` in your browser

### Adding Music Files

**First Time Setup**
1. Music player opens with empty playlist
2. Click "Upload Music" button
3. Select audio files from your computer
4. Multiple files can be selected at once
5. Supported formats: MP3, WAV, M4A, FLAC, etc.

**File Information**
- Each file automatically shows:
  - Title (filename without extension)
  - Artist (shown as "Local File")
  - Duration (automatically calculated)

### Playlist Navigation

**Playlist Panel** (Left Side)
- Shows all your tracks
- Each track displays:
  - Track number
  - Title
  - Artist name
  - Duration

**Playing Indicator**
- Active track has purple gradient background
- Playing icon shows animated pulse
- Currently playing track is highlighted

**Select a Track**
- Click any track in the playlist
- Track begins playing automatically
- Album art starts rotating

### Playback Controls

**Main Controls** (Center, Below Album Art)

1. **Play/Pause Button** (Large Purple)
   - Click to play current track
   - Click again to pause
   - Keyboard: Spacebar (when focused)

2. **Previous Track** (Left Arrow)
   - Skip to previous track
   - If at first track, goes to last (when repeat all is on)

3. **Next Track** (Right Arrow)
   - Skip to next track
   - If shuffle is on, plays random track
   - If at last track, goes to first (when repeat all is on)

4. **Repeat Button** (Left of Previous)
   - Click to cycle through modes:
     - **Off**: No repeat
     - **Repeat One**: Repeat current track
     - **Repeat All**: Repeat entire playlist
   - Active mode shows blue highlight

5. **Shuffle Button** (Right of Next)
   - Click to toggle shuffle on/off
   - When on: plays tracks in random order
   - Active state shows blue highlight

### Progress Bar

**Seek Control** (Below Track Info)
- Shows current playback position
- Drag slider to seek to any position
- Time labels show current time and total duration
- Format: M:SS (minutes:seconds)

### Volume Control

**Volume Slider** (Bottom Section)
- Speaker icon on left
- Drag slider to adjust volume (0-100)
- Icon changes based on volume level:
  - Muted: 0%
  - Low: 1-49%
  - High: 50-100%

### Visual Features

**Album Art Display**
- Large circular display (center)
- Purple gradient background
- Rotates continuously when playing
- Headphone icon when no track selected

**Sound Wave Animation**
- Appears below album art when playing
- Five animated bars pulse with music
- Creates dynamic visual effect

**Audio Visualizer** (Bottom Card)
- 50 vertical bars
- Animate in response to playback
- Gradient colors match theme
- Shows audio activity

### Understanding the Interface

**Now Playing Info**
- Large title displays current track name
- Subtitle shows artist name
- Empty state: "No Track Selected" / "Select a track to play"

**Track States**
- Not Playing: Gray/neutral appearance
- Selected: Purple gradient background
- Playing: Animated icon, rotating album art

### Keyboard Shortcuts
While focused on music player:
- **Space**: Play/Pause
- **Arrow keys**: Navigate controls

### Tips for Best Experience

1. **Organize Your Music**
   - Use descriptive filenames
   - Files show as track titles

2. **Create Playlists**
   - Upload related tracks together
   - Rearrange by clicking in order you want

3. **Use Shuffle for Variety**
   - Great for large playlists
   - Keeps listening fresh

4. **Repeat for Favorites**
   - Use Repeat One for favorite tracks
   - Use Repeat All for continuous playback

---

## 👥 User Management (Admin)

*This section is only for Admin and SuperAdmin users.*

### Accessing User Management

1. **From Dashboard**
   - Look for "User Management" card (orange)
   - Only visible if you have admin privileges
   - Click "Manage Users"

### User Table Overview

The user table displays all registered users with:
- **ID**: Unique user identifier
- **Name**: User's first name
- **Surname**: User's last name
- **Email**: User's email address
- **Role**: User's role with colored badge
- **Actions**: Edit and delete buttons

### Role Badges

- **SuperAdmin** (Red): System administrator
- **Admin** (Orange): User administrator
- **User** (Blue): Standard user
- **Guest** (Gray): Limited access user

### Adding New Users

1. **Click "Add New User"**
   - Button in top-right corner (green with plus icon)

2. **Fill in User Details**
   - Name: Required, user's first name
   - Surname: Required, user's last name
   - Email: Required, valid email format
   - Role: Select from dropdown

3. **Create User**
   - Click "Create" button
   - User is added to the table
   - Success message appears

### Editing Users

1. **Locate User**
   - Find user in the table
   - Use column sorting if needed

2. **Click Edit Button**
   - Blue pencil icon in Actions column

3. **Update Information**
   - Modify any field as needed
   - Change role if required

4. **Save Changes**
   - Click "Update" button
   - Changes are saved immediately
   - Success message confirms update

### Deleting Users

1. **Locate User**
   - Find user to delete in table

2. **Click Delete Button**
   - Red trash icon in Actions column
   - Button is disabled for SuperAdmin accounts

3. **Confirm Deletion**
   - Dialog asks for confirmation
   - Click "Confirm" to proceed
   - User is permanently removed

**Important Notes:**
- SuperAdmin accounts cannot be deleted (safety measure)
- Deletion is permanent and cannot be undone
- Consider carefully before deleting

### Sorting and Searching

**Sort by Column**
- Click any column header to sort
- Click again for descending order
- Useful for organizing large user lists

**Quick Navigation**
- Use "Back to Dashboard" to return home
- "Logout" button available in header

---

## 💡 Tips & Tricks

### General Usage

1. **Keep Track of Downloads**
   - Regularly check Downloads History
   - Clear completed downloads to stay organized

2. **Dashboard Statistics**
   - Monitor pending downloads
   - View total download count at a glance

3. **Multiple Accounts**
   - Use different roles for different access levels
   - Admins can manage all users

### Downloader Tips

1. **Batch Processing**
   - Use file upload for multiple downloads
   - Create organized .txt files with grouped links

2. **Queue Management**
   - Review queue before downloading
   - Remove duplicates or unwanted links

3. **Link Verification**
   - Ensure URLs are complete and valid
   - Check for proper YouTube URL format

### Music Player Tips

1. **Audio Quality**
   - Upload high-quality audio files
   - Supported formats: MP3, WAV, M4A, FLAC

2. **Playlist Organization**
   - Name files descriptively
   - Upload albums or playlists together

3. **Performance**
   - Large files may take time to load
   - Browser caches files for faster playback

### Admin Tips

1. **User Roles**
   - Assign appropriate roles based on trust level
   - Regular users don't need admin access

2. **User Management**
   - Regularly review user accounts
   - Remove inactive or unnecessary accounts

3. **Security**
   - Use strong passwords for admin accounts
   - Don't share admin credentials

---

## 🔧 Troubleshooting

### Login Issues

**Problem**: Can't log in
- **Check**: Username and password are correct
- **Solution**: Use signup page if account doesn't exist
- **Note**: Usernames are case-sensitive

**Problem**: "User not found" error
- **Solution**: Create a new account via Sign Up
- **Check**: You're entering username, not email

### Download Issues

**Problem**: Can't add links to queue
- **Check**: URL is a valid YouTube link
- **Check**: Input field is not empty
- **Solution**: Copy complete URL including https://

**Problem**: Downloads not appearing in history
- **Check**: You clicked "Download All" button
- **Solution**: Refresh the Downloads History page

### Music Player Issues

**Problem**: Can't upload music files
- **Check**: Browser allows file uploads
- **Check**: Files are audio format
- **Solution**: Try different browser if blocked

**Problem**: Music won't play
- **Check**: Browser supports HTML5 audio
- **Check**: File format is supported
- **Solution**: Convert to MP3 format

**Problem**: No sound
- **Check**: Volume slider is not at 0
- **Check**: System volume is on
- **Check**: Browser tab is not muted

### User Management Issues

**Problem**: Can't see User Management card
- **Check**: Your role (must be Admin or SuperAdmin)
- **Solution**: Contact administrator for role upgrade

**Problem**: Can't delete user
- **Check**: User is not SuperAdmin
- **Note**: SuperAdmin protection prevents deletion

### General Issues

**Problem**: Page won't load
- **Solution**: Refresh browser (F5)
- **Check**: Internet connection
- **Solution**: Clear browser cache

**Problem**: Changes not saving
- **Check**: localStorage is enabled in browser
- **Solution**: Check browser privacy settings

**Problem**: Interface looks broken
- **Solution**: Use modern browser (Chrome, Firefox, Safari)
- **Solution**: Disable browser extensions temporarily

---

## ❓ FAQ

### Account & Authentication

**Q: How do I reset my password?**
A: Password reset functionality is not currently implemented. Contact system administrator or create new account.

**Q: Can I change my username?**
A: No direct username change. Admin can edit your account or create new one.

**Q: What happens when I logout?**
A: Session ends and you return to login page. Your data remains saved.

### Downloads

**Q: Where are downloaded videos stored?**
A: Videos are tracked in the system. Actual file storage depends on backend implementation.

**Q: Can I download private videos?**
A: No, only public YouTube videos can be downloaded.

**Q: Is there a download limit?**
A: No built-in limit, but consider system resources and storage space.

**Q: Can I pause downloads?**
A: Current version doesn't support pause/resume. This is a planned feature.

### Music Player

**Q: What audio formats are supported?**
A: MP3, WAV, M4A, FLAC, OGG, and other HTML5-compatible formats.

**Q: Can I create playlists?**
A: Currently, all uploaded files form a single playlist. Multiple playlist support is planned.

**Q: Is there an equalizer?**
A: Not in current version. Planned for future release.

**Q: Can I share my playlists?**
A: Not currently. Files are stored locally in browser.

### User Management

**Q: Who can create admin accounts?**
A: Only SuperAdmins can assign admin roles.

**Q: How many admins can there be?**
A: No limit on admin accounts.

**Q: What's the difference between Admin and SuperAdmin?**
A: SuperAdmin accounts cannot be deleted and have ultimate control.

### Technical

**Q: Does this work offline?**
A: No, internet connection required for app functionality.

**Q: Can I use on mobile?**
A: Yes, interface is responsive and mobile-friendly.

**Q: Which browsers are supported?**
A: Chrome, Firefox, Safari, Edge (latest versions). IE not supported.

**Q: Is my data secure?**
A: Data stored in browser localStorage. For production, use proper backend security.

---

## 📞 Getting Help

### Support Resources

- **User Manual**: This document
- **Technical Documentation**: See README.md
- **GitHub Issues**: Report bugs and request features
- **Email Support**: contact@example.com

### Reporting Issues

When reporting problems, include:
1. What you were trying to do
2. What happened instead
3. Browser and version
4. Steps to reproduce
5. Screenshots if applicable

---

## 📋 Quick Reference

### Keyboard Shortcuts
- **Enter**: Submit forms (login, signup)
- **Escape**: Close dialogs
- **Space**: Play/Pause (music player)

### Status Colors
- **Green**: Success, completed
- **Blue**: Info, active
- **Orange**: Warning, pending
- **Red**: Error, failed, danger
- **Gray**: Neutral, inactive

### Role Access Levels
- **Guest**: Basic features only
- **User**: Full user features
- **Admin**: User management + all user features
- **SuperAdmin**: Complete system access

---

## 🎉 Enjoy Steal UI!

Thank you for using Steal UI! We hope this manual helps you make the most of the application. For additional help, refer to the technical documentation or contact support.

**Happy downloading and listening! 🎵**

---

*Last Updated: December 19, 2025*
*Version: 1.0.0*
