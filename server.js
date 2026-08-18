const express = require('express');
const cors = require('cors');
const sqlite = require('better-sqlite3');
const path = require('path');
const multer = require('multer');
const fs = require('fs');

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'public', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Setup database
const db = new sqlite('database.sqlite');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content TEXT NOT NULL,
    author_name TEXT NOT NULL,
    author_handle TEXT NOT NULL,
    author_avatar TEXT NOT NULL,
    attachment_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id INTEGER NOT NULL,
    content TEXT NOT NULL,
    author_name TEXT NOT NULL,
    author_handle TEXT NOT NULL,
    author_avatar TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES posts(id)
  );

  CREATE TABLE IF NOT EXISTS profiles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    handle TEXT NOT NULL,
    bio TEXT,
    avatar_url TEXT
  );
`);

// Seed data if empty
const countPosts = db.prepare('SELECT COUNT(*) as count FROM posts').get().count;
if (countPosts === 0) {
  const insertPost = db.prepare(`
    INSERT INTO posts (content, author_name, author_handle, author_avatar, attachment_url, created_at) 
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  
  const info = insertPost.run(
    'TOC solutions are up on Cohort 👀\nhave a look whenever you want... panic studying before the exam is still an option 😋',
    'Vrushabh Hirap',
    '@vrushabhhirap',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=Vrushabh',
    'https://drive.google.com/drive/folders/1vK-5yOiEpuYwEnIvUx_n_JXfj...',
    '2023-05-06T10:00:00Z'
  );

  const insertComment = db.prepare(`
    INSERT INTO comments (post_id, content, author_name, author_handle, author_avatar, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  
  insertComment.run(
    info.lastInsertRowid,
    'Cohort goated ngl',
    'SOHAM ZAGARE',
    '@soham24',
    'https://api.dicebear.com/7.x/initials/svg?seed=SZ&backgroundColor=3b82f6',
    '2023-05-06T11:30:00Z'
  );
}

const countProfiles = db.prepare('SELECT COUNT(*) as count FROM profiles').get().count;
if (countProfiles === 0) {
  const insertProfile = db.prepare(`
    INSERT INTO profiles (name, handle, bio, avatar_url)
    VALUES (?, ?, ?, ?)
  `);
  insertProfile.run(
    'Tejaswini Burkule',
    '@tejaswiniburkule',
    'Web Developer | UI/UX Enthusiast | Building Spidey404 🕷️\\nPassionate about creating interactive and beautiful user experiences.',
    'https://freepngimg.com/thumb/spiderman/35472-1-spiderman-transparent-background-thumb.png'
  );
}

// API Routes
app.get('/api/posts', (req, res) => {
  try {
    const posts = db.prepare('SELECT * FROM posts ORDER BY created_at DESC').all();
    const getComments = db.prepare('SELECT * FROM comments WHERE post_id = ? ORDER BY created_at ASC');
    
    posts.forEach(post => {
      post.comments = getComments.all(post.id);
    });
    
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/posts', (req, res) => {
  try {
    const { content, attachment_url } = req.body;
    // Hardcoded author for demo
    const author_name = 'Test User';
    const author_handle = '@testuser';
    const author_avatar = 'https://api.dicebear.com/7.x/initials/svg?seed=TU&backgroundColor=a855f7';
    
    const stmt = db.prepare(`
      INSERT INTO posts (content, author_name, author_handle, author_avatar, attachment_url)
      VALUES (?, ?, ?, ?, ?)
    `);
    const info = stmt.run(content, author_name, author_handle, author_avatar, attachment_url);
    
    const newPost = db.prepare('SELECT * FROM posts WHERE id = ?').get(info.lastInsertRowid);
    newPost.comments = [];
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/posts/:id/comments', (req, res) => {
  try {
    const { content } = req.body;
    const postId = req.params.id;
    // Hardcoded author for demo
    const author_name = 'Test User';
    const author_handle = '@testuser';
    const author_avatar = 'https://api.dicebear.com/7.x/initials/svg?seed=TU&backgroundColor=a855f7';
    
    const stmt = db.prepare(`
      INSERT INTO comments (post_id, content, author_name, author_handle, author_avatar)
      VALUES (?, ?, ?, ?, ?)
    `);
    const info = stmt.run(postId, content, author_name, author_handle, author_avatar);
    
    const newComment = db.prepare('SELECT * FROM comments WHERE id = ?').get(info.lastInsertRowid);
    res.status(201).json(newComment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Profile Routes
app.get('/api/profile', (req, res) => {
  try {
    const profile = db.prepare('SELECT * FROM profiles WHERE id = 1').get();
    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/profile', upload.single('avatar'), (req, res) => {
  try {
    const { name, handle, bio } = req.body;
    let avatar_url = req.body.avatar_url; // Default to existing URL if no file

    if (req.file) {
      avatar_url = '/uploads/' + req.file.filename;
    }

    const stmt = db.prepare(`
      UPDATE profiles 
      SET name = ?, handle = ?, bio = ?, avatar_url = ?
      WHERE id = 1
    `);
    stmt.run(name, handle, bio, avatar_url);

    const updatedProfile = db.prepare('SELECT * FROM profiles WHERE id = 1').get();
    res.json(updatedProfile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Server is running on http://localhost:' + PORT);
});
