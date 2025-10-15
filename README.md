# JukeJams - Linktree-Style Social Media Hub

A customizable Linktree-style website to showcase all your social media links in one place.

## Features

- 📱 Mobile-friendly responsive design
- 🎨 Beautiful gradient background with hover effects
- 🔧 Admin panel to add, remove, and toggle links
- 🚀 Easy deployment to Railway.app
- 💾 JSON-based data storage (no database required)
- ✨ Pre-configured for popular social media platforms

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. For development with auto-restart:
```bash
npm run dev
```

4. Open your browser and navigate to:
- Main page: `http://localhost:3000`
- Admin panel: `http://localhost:3000/admin.html`

## Deploying to Railway.app

1. Install the Railway CLI (optional):
```bash
npm install -g @railway/cli
```

2. Log in to Railway:
```bash
railway login
```

3. Initialize a new Railway project:
```bash
railway init
```

4. Deploy:
```bash
railway up
```

### Alternative: Deploy via GitHub

1. Push your code to a GitHub repository
2. Go to [Railway.app](https://railway.app)
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Choose your repository
6. Railway will automatically detect and deploy your Node.js app

## Admin Panel Usage

1. Navigate to `/admin.html`
2. **Add Links**: Fill in the form at the bottom with platform name, URL, and icon
3. **Enable/Disable Links**: Click the toggle button to show/hide links from the main page
4. **Delete Links**: Remove links permanently by clicking the delete button

## Customization

### Changing Social Media URLs

1. Edit the URLs in the admin panel, or
2. Manually edit `data/links.json`

### Adding Custom Platforms

In the admin panel, select "Other (Link Icon)" for custom platforms not in the predefined list.

### Styling

Edit `public/styles.css` to customize:
- Colors and gradients
- Button styles
- Font sizes
- Hover effects

### Logo

Replace `logo/jukejamslogo.png` with your own logo (recommended size: 300x300px).

## Project Structure

```
JukeJams/
├── server.js           # Express server and API endpoints
├── package.json        # Dependencies and scripts
├── logo/              # Logo image
│   └── jukejamslogo.png
├── public/            # Frontend files
│   ├── index.html     # Main landing page
│   ├── admin.html     # Admin panel
│   ├── styles.css     # Styling
│   ├── script.js      # Main page JavaScript
│   └── admin.js       # Admin panel JavaScript
└── data/              # Data storage (auto-generated)
    └── links.json     # Social media links configuration
```

## Tech Stack

- **Backend**: Node.js + Express
- **Frontend**: HTML, CSS, JavaScript (Vanilla)
- **Icons**: Font Awesome 6
- **Storage**: JSON file-based
- **Deployment**: Railway.app

## License

ISC
