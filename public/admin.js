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

let editingLinkId = null;

// Password protection
async function checkPassword() {
    const password = document.getElementById('passwordInput').value;
    const errorMsg = document.getElementById('passwordError');

    try {
        const response = await fetch('/api/admin/verify', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ password })
        });

        const result = await response.json();

        if (result.success) {
            document.getElementById('passwordModal').style.display = 'none';
            document.getElementById('adminContent').style.display = 'block';
            loadAdminLinks();
            loadBackgroundSettings();
        } else {
            errorMsg.textContent = 'Incorrect password. Please try again.';
        }
    } catch (error) {
        errorMsg.textContent = 'Error verifying password. Please try again.';
    }
}

// Allow Enter key to submit password
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('passwordInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkPassword();
        }
    });

    // Background type selector
    document.getElementById('bgType').addEventListener('change', (e) => {
        const type = e.target.value;
        document.getElementById('gradientFields').style.display = type === 'gradient' ? 'block' : 'none';
        document.getElementById('colorField').style.display = type === 'color' ? 'block' : 'none';
        document.getElementById('imageField').style.display = type === 'image' ? 'block' : 'none';
        document.getElementById('videoField').style.display = type === 'video' ? 'block' : 'none';
    });
});

// Load current background settings
async function loadBackgroundSettings() {
    try {
        const response = await fetch('/api/background');
        const bg = await response.json();

        document.getElementById('bgType').value = bg.type;

        // Trigger change event to show correct fields
        document.getElementById('bgType').dispatchEvent(new Event('change'));

        switch (bg.type) {
            case 'gradient':
                document.getElementById('bgGradient').value = bg.value;
                break;
            case 'color':
                document.getElementById('bgColor').value = bg.value;
                break;
            case 'image':
                document.getElementById('bgImage').value = bg.value;
                break;
            case 'video':
                document.getElementById('bgVideo').value = bg.value;
                break;
        }
    } catch (error) {
        console.error('Error loading background settings:', error);
    }
}

// Handle background form submission
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('backgroundForm').addEventListener('submit', async (e) => {
        e.preventDefault();

        const type = document.getElementById('bgType').value;
        let value;

        switch (type) {
            case 'gradient':
                value = document.getElementById('bgGradient').value;
                break;
            case 'color':
                value = document.getElementById('bgColor').value;
                break;
            case 'image':
                value = document.getElementById('bgImage').value;
                break;
            case 'video':
                value = document.getElementById('bgVideo').value;
                break;
        }

        try {
            const response = await fetch('/api/background', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ type, value })
            });

            if (response.ok) {
                alert('Background updated successfully!');
            } else {
                throw new Error('Failed to update background');
            }
        } catch (error) {
            console.error('Error updating background:', error);
            alert('Error updating background. Please try again.');
        }
    });
});

// Load and display all links
async function loadAdminLinks() {
    try {
        const response = await fetch('/api/links');
        const links = await response.json();

        const container = document.getElementById('adminLinksList');
        container.innerHTML = '';

        links.forEach(link => {
            const linkItem = document.createElement('div');
            linkItem.className = 'admin-link-item';

            const icon = iconMap[link.icon] || iconMap.link;

            linkItem.innerHTML = `
                <div class="link-info">
                    <strong><i class="${icon}"></i> ${link.name}</strong>
                    <span>${link.url}</span>
                </div>
                <div class="link-actions">
                    <button class="btn btn-edit" onclick="editLink(${link.id}, '${link.name.replace(/'/g, "\\'")}', '${link.url}', '${link.icon}')">
                        Edit
                    </button>
                    <button class="btn btn-toggle ${!link.enabled ? 'disabled' : ''}" onclick="toggleLink(${link.id}, ${!link.enabled})">
                        ${link.enabled ? 'Disable' : 'Enable'}
                    </button>
                    <button class="btn btn-delete" onclick="deleteLink(${link.id})">
                        Delete
                    </button>
                </div>
            `;

            container.appendChild(linkItem);
        });
    } catch (error) {
        console.error('Error loading links:', error);
        alert('Error loading links. Please try again.');
    }
}

// Edit link
function editLink(id, name, url, icon) {
    editingLinkId = id;
    document.getElementById('linkName').value = name;
    document.getElementById('linkUrl').value = url;
    document.getElementById('linkIcon').value = icon;

    // Change button text
    const submitBtn = document.querySelector('#addLinkForm button[type="submit"]');
    submitBtn.textContent = 'Update Link';

    // Scroll to form
    document.getElementById('addLinkForm').scrollIntoView({ behavior: 'smooth' });
}

// Toggle link enabled/disabled
async function toggleLink(id, enabled) {
    try {
        const response = await fetch(`/api/links/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ enabled })
        });

        if (response.ok) {
            loadAdminLinks();
        } else {
            throw new Error('Failed to update link');
        }
    } catch (error) {
        console.error('Error toggling link:', error);
        alert('Error updating link. Please try again.');
    }
}

// Delete link
async function deleteLink(id) {
    if (!confirm('Are you sure you want to delete this link?')) {
        return;
    }

    try {
        const response = await fetch(`/api/links/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            loadAdminLinks();
        } else {
            throw new Error('Failed to delete link');
        }
    } catch (error) {
        console.error('Error deleting link:', error);
        alert('Error deleting link. Please try again.');
    }
}

// Add or update link
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('addLinkForm').addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('linkName').value;
        const url = document.getElementById('linkUrl').value;
        const icon = document.getElementById('linkIcon').value;

        try {
            let response;

            if (editingLinkId) {
                // Update existing link
                response = await fetch(`/api/links/${editingLinkId}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ name, url, icon })
                });
            } else {
                // Add new link
                response = await fetch('/api/links', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ name, url, icon })
                });
            }

            if (response.ok) {
                document.getElementById('addLinkForm').reset();
                const submitBtn = document.querySelector('#addLinkForm button[type="submit"]');
                submitBtn.textContent = 'Add Link';
                editingLinkId = null;
                loadAdminLinks();
            } else {
                throw new Error('Failed to save link');
            }
        } catch (error) {
            console.error('Error saving link:', error);
            alert('Error saving link. Please try again.');
        }
    });
});
