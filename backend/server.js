const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();
const { parseFile } = require('music-metadata');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Initialize SQLite Database
const db = new sqlite3.Database('./music.db', (err) => {
    if (err) {
        console.error('Error opening database:', err);
    } else {
        console.log('Connected to SQLite database');
        // Create songs table if it doesn't exist
        db.run(`CREATE TABLE IF NOT EXISTS songs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      artist TEXT,
      album TEXT,
      duration REAL,
      filename TEXT NOT NULL,
      filepath TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
    }
});

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        // Allow only audio files
        if (file.mimetype.startsWith('audio/')) {
            cb(null, true);
        } else {
            cb(new Error('Only audio files are allowed!'), false);
        }
    },
    limits: {
        fileSize: 50 * 1024 * 1024 // 50MB limit
    }
});

// Routes

// Get all songs
app.get('/api/songs', (req, res) => {
    db.all('SELECT * FROM songs ORDER BY created_at DESC', (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Upload song
app.post('/api/upload', upload.single('song'), async(req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        const filepath = req.file.path;
        const filename = req.file.filename;

        // Extract metadata from the audio file
        let metadata = {};
        try {
            metadata = await parseFile(filepath);
        } catch (metadataError) {
            console.log('Could not extract metadata:', metadataError.message);
        }

        const title = metadata.common ? .title || req.file.originalname.replace(/\.[^/.]+$/, "");
        const artist = metadata.common ? .artist || 'Unknown Artist';
        const album = metadata.common ? .album || 'Unknown Album';
        const duration = metadata.format ? .duration || 0;

        // Save to database
        db.run(
            'INSERT INTO songs (title, artist, album, duration, filename, filepath) VALUES (?, ?, ?, ?, ?, ?)', [title, artist, album, duration, filename, filepath],
            function(err) {
                if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                }
                res.json({
                    id: this.lastID,
                    title,
                    artist,
                    album,
                    duration,
                    filename,
                    message: 'Song uploaded successfully!'
                });
            }
        );
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ error: 'Failed to upload song' });
    }
});

// Stream song
app.get('/api/stream/:id', (req, res) => {
    const songId = req.params.id;

    db.get('SELECT * FROM songs WHERE id = ?', [songId], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }

        if (!row) {
            res.status(404).json({ error: 'Song not found' });
            return;
        }

        const filepath = row.filepath;

        if (!fs.existsSync(filepath)) {
            res.status(404).json({ error: 'File not found' });
            return;
        }

        const stat = fs.statSync(filepath);
        const fileSize = stat.size;
        const range = req.headers.range;

        if (range) {
            // Handle range requests for audio streaming
            const parts = range.replace(/bytes=/, "").split("-");
            const start = parseInt(parts[0], 10);
            const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
            const chunksize = (end - start) + 1;
            const file = fs.createReadStream(filepath, { start, end });
            const head = {
                'Content-Range': `bytes ${start}-${end}/${fileSize}`,
                'Accept-Ranges': 'bytes',
                'Content-Length': chunksize,
                'Content-Type': 'audio/mpeg',
            };
            res.writeHead(206, head);
            file.pipe(res);
        } else {
            const head = {
                'Content-Length': fileSize,
                'Content-Type': 'audio/mpeg',
            };
            res.writeHead(200, head);
            fs.createReadStream(filepath).pipe(res);
        }
    });
});

// Delete song
app.delete('/api/songs/:id', (req, res) => {
    const songId = req.params.id;

    db.get('SELECT * FROM songs WHERE id = ?', [songId], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }

        if (!row) {
            res.status(404).json({ error: 'Song not found' });
            return;
        }

        // Delete file from filesystem
        if (fs.existsSync(row.filepath)) {
            fs.unlinkSync(row.filepath);
        }

        // Delete from database
        db.run('DELETE FROM songs WHERE id = ?', [songId], function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            res.json({ message: 'Song deleted successfully' });
        });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Upload your songs at http://localhost:${PORT}/api/upload`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) {
            console.error(err.message);
        }
        console.log('Database connection closed.');
        process.exit(0);
    });
});