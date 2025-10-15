const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static('public'));
app.use('/logo', express.static('logo'));

// Data file paths
const DATA_FILE = path.join(__dirname, 'data', 'links.json');
const BG_FILE = path.join(__dirname, 'data', 'background.json');
const ADMIN_PASSWORD = 'Blessings2025';

// Initialize data directory if it doesn't exist
if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'));
}

// Initialize links file
if (!fs.existsSync(DATA_FILE)) {
  const defaultLinks = [
    { id: 1, name: 'YouTube', url: 'https://youtube.com/@jukejams', icon: 'youtube', enabled: true },
    { id: 2, name: 'TikTok', url: 'https://tiktok.com/@jukejams', icon: 'tiktok', enabled: true },
    { id: 3, name: 'Instagram', url: 'https://instagram.com/jukejams', icon: 'instagram', enabled: true },
    { id: 4, name: 'Twitter (X)', url: 'https://twitter.com/jukejams', icon: 'twitter', enabled: true },
    { id: 5, name: 'Twitch', url: 'https://twitch.tv/jukejams', icon: 'twitch', enabled: true },
    { id: 6, name: 'Spotify', url: 'https://open.spotify.com/user/jukejams', icon: 'spotify', enabled: true },
    { id: 7, name: 'Facebook', url: 'https://facebook.com/jukejams', icon: 'facebook', enabled: true }
  ];
  fs.writeFileSync(DATA_FILE, JSON.stringify(defaultLinks, null, 2));
}

// Initialize background settings file
if (!fs.existsSync(BG_FILE)) {
  const defaultBg = {
    type: 'gradient',
    value: '#667eea, #764ba2'
  };
  fs.writeFileSync(BG_FILE, JSON.stringify(defaultBg, null, 2));
}

// Helper function to read links
function readLinks() {
  const data = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(data);
}

// Helper function to write links
function writeLinks(links) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(links, null, 2));
}

// Helper function to read background settings
function readBackground() {
  const data = fs.readFileSync(BG_FILE, 'utf8');
  return JSON.parse(data);
}

// Helper function to write background settings
function writeBackground(bg) {
  fs.writeFileSync(BG_FILE, JSON.stringify(bg, null, 2));
}

// API Routes
// Admin password verification
app.post('/api/admin/verify', (req, res) => {
  const { password } = req.body;
  if (password === ADMIN_PASSWORD) {
    res.json({ success: true });
  } else {
    res.status(401).json({ success: false, error: 'Incorrect password' });
  }
});

// Background settings
app.get('/api/background', (req, res) => {
  const bg = readBackground();
  res.json(bg);
});

app.post('/api/background', (req, res) => {
  const bg = {
    type: req.body.type,
    value: req.body.value
  };
  writeBackground(bg);
  res.json(bg);
});

// Link Routes
app.get('/api/links', (req, res) => {
  const links = readLinks();
  res.json(links);
});

app.get('/api/links/enabled', (req, res) => {
  const links = readLinks().filter(link => link.enabled);
  res.json(links);
});

app.post('/api/links', (req, res) => {
  const links = readLinks();
  const newLink = {
    id: Date.now(),
    name: req.body.name,
    url: req.body.url,
    icon: req.body.icon || 'link',
    enabled: true
  };
  links.push(newLink);
  writeLinks(links);
  res.json(newLink);
});

app.put('/api/links/:id', (req, res) => {
  const links = readLinks();
  const index = links.findIndex(link => link.id === parseInt(req.params.id));
  if (index !== -1) {
    links[index] = { ...links[index], ...req.body };
    writeLinks(links);
    res.json(links[index]);
  } else {
    res.status(404).json({ error: 'Link not found' });
  }
});

app.delete('/api/links/:id', (req, res) => {
  const links = readLinks();
  const filteredLinks = links.filter(link => link.id !== parseInt(req.params.id));
  writeLinks(filteredLinks);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
