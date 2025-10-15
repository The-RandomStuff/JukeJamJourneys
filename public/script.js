// Icon mapping for social media platforms
const iconMap = {
    youtube: 'fa-brands fa-youtube',
    tiktok: 'fa-brands fa-tiktok',
    instagram: 'fa-brands fa-instagram',
    twitter: 'fa-brands fa-x-twitter',
    twitch: 'fa-brands fa-twitch',
    spotify: 'fa-brands fa-spotify',
    facebook: 'fa-brands fa-facebook',
    link: 'fa-solid fa-link'
};

// Load and apply background
async function loadBackground() {
    try {
        const response = await fetch('/api/background');
        const bg = await response.json();

        // Remove any existing video elements
        const existingVideo = document.getElementById('bgVideo');
        const existingOverlay = document.getElementById('bgVideoOverlay');
        if (existingVideo) existingVideo.remove();
        if (existingOverlay) existingOverlay.remove();

        const body = document.body;

        switch (bg.type) {
            case 'gradient':
                const colors = bg.value.split(',').map(c => c.trim());
                body.style.background = `linear-gradient(135deg, ${colors[0]} 0%, ${colors[1]} 100%)`;
                break;
            case 'color':
                body.style.background = bg.value;
                break;
            case 'image':
                body.style.background = `url('${bg.value}')`;
                body.style.backgroundSize = 'cover';
                body.style.backgroundPosition = 'center';
                body.style.backgroundAttachment = 'fixed';
                break;
            case 'video':
                body.style.background = 'none';
                const video = document.createElement('video');
                video.id = 'bgVideo';
                video.autoplay = true;
                video.loop = true;
                video.muted = true;
                video.playsInline = true;
                video.src = bg.value;
                document.body.prepend(video);

                const overlay = document.createElement('div');
                overlay.id = 'bgVideoOverlay';
                document.body.prepend(overlay);
                break;
        }
    } catch (error) {
        console.error('Error loading background:', error);
    }
}

// Load and display links
async function loadLinks() {
    try {
        const response = await fetch('/api/links/enabled');
        const links = await response.json();

        const container = document.getElementById('linksContainer');
        container.innerHTML = '';

        links.forEach(link => {
            const linkElement = document.createElement('a');
            linkElement.href = link.url;
            linkElement.target = '_blank';
            linkElement.rel = 'noopener noreferrer';
            linkElement.className = `link-button ${link.icon}`;

            const icon = iconMap[link.icon] || iconMap.link;

            linkElement.innerHTML = `
                <i class="${icon}"></i>
                <span>${link.name}</span>
            `;

            container.appendChild(linkElement);
        });
    } catch (error) {
        console.error('Error loading links:', error);
    }
}

// Load everything when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadBackground();
    loadLinks();
});
