# Spotify Clone 🎵

A full-stack Spotify clone built with React and Node.js where you can upload and stream your own music!

## Features ✨

- 🎵 **Music Upload**: Drag & drop or browse to upload audio files (MP3, WAV, M4A, etc.)
- 🎧 **Music Streaming**: Stream uploaded songs with full audio controls
- ⏯️ **Audio Player**: Play, pause, seek, and volume controls
- 📝 **Metadata Extraction**: Automatically extracts song title, artist, album, and duration
- 🗃️ **Song Management**: View your music library and delete songs
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🌙 **Spotify-like UI**: Dark theme with modern design

## Tech Stack 🛠️

### Backend
- **Node.js** with Express.js
- **SQLite** database for song metadata
- **Multer** for file uploads
- **music-metadata** for extracting audio metadata
- **CORS** for cross-origin requests

### Frontend
- **React.js** with Hooks
- **React Icons** for UI icons
- **Axios** for API calls
- **CSS3** with modern styling

## Installation & Setup 🚀

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```
   The app will open in your browser at `http://localhost:3000`

## Usage 📖

1. **Upload Music**: 
   - Click on the upload area in the sidebar or drag & drop audio files
   - Supported formats: MP3, WAV, M4A, FLAC, etc.

2. **Play Music**: 
   - Click the play button next to any song in your library
   - Use the bottom player controls to play/pause, seek, and adjust volume

3. **Manage Library**: 
   - View all your uploaded songs in the main content area
   - Delete songs using the trash icon

## Project Structure 📁

```
spotify-clone/
├── backend/
│   ├── uploads/          # Uploaded audio files
│   ├── server.js         # Express server
│   ├── package.json      # Backend dependencies
│   └── music.db          # SQLite database (created automatically)
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/   # React components
│   │   │   ├── MusicPlayer.js
│   │   │   ├── SongList.js
│   │   │   └── UploadForm.js
│   │   ├── App.js        # Main React component
│   │   ├── App.css       # Styling
│   │   └── index.js      # React entry point
│   └── package.json      # Frontend dependencies
└── README.md
```

## API Endpoints 🔗

- `GET /api/songs` - Get all uploaded songs
- `POST /api/upload` - Upload a new song
- `GET /api/stream/:id` - Stream a song by ID
- `DELETE /api/songs/:id` - Delete a song

## Features in Detail 🔍

### Music Upload
- Drag & drop interface with visual feedback
- File type validation for audio files only
- Automatic metadata extraction (title, artist, album, duration)
- Progress indication during upload

### Music Player
- Full audio controls (play, pause, seek)
- Volume control with mute functionality
- Progress bar with click-to-seek
- Currently playing song display

### Song Library
- Grid layout showing all uploaded songs
- Song information display (title, artist, album, duration)
- Play/pause controls for each song
- Delete functionality for unwanted songs

## Styling 🎨

The app features a modern Spotify-inspired design with:
- Dark theme with green accent colors
- Responsive grid layout
- Smooth animations and transitions
- Glassmorphism effects
- Mobile-friendly responsive design

## Development 💻

### Available Scripts

**Backend:**
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

**Frontend:**
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests

## Contributing 🤝

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License 📄

This project is open source and available under the [MIT License](LICENSE).

## Screenshots 📸

*Upload Interface:*
- Drag & drop area for easy file uploads
- Support for multiple audio formats

*Music Library:*
- Clean list view of all uploaded songs
- Quick play/pause controls

*Music Player:*
- Bottom fixed player with full controls
- Progress bar and volume slider

## Future Enhancements 🚀

- [ ] Playlist creation and management
- [ ] Search functionality
- [ ] User authentication
- [ ] Song favorites/likes
- [ ] Audio visualization
- [ ] Queue management
- [ ] Shuffle and repeat modes

---

**Note**: This is a demo project for educational purposes. Make sure you have the rights to upload and stream any music files you use with this application.