function extractUnsplashId(url) {
    try {
        // Handle full Unsplash URLs
        if (url.includes('unsplash.com/photos/')) {
            const parts = url.split('/');
            // Get the last part of the URL
            let lastPart = parts[parts.length - 1];
            
            // Remove any backticks that might have been copied
            lastPart = lastPart.replace(/`/g, '');
            
            // Remove any query parameters
            lastPart = lastPart.split('?')[0];
            
            // If it contains a description, get the ID from the end
            const matches = lastPart.match(/[a-zA-Z0-9_-]{11}/);
            if (matches) {
                return matches[0];
            }
        }
    } catch (err) {
        console.error('Error extracting Unsplash ID:', err);
    }
    return null;
}

function convertUnsplashUrl(url) {
    try {
        // Clean the URL first
        url = url.trim().replace(/`/g, '');

        // If it's already a direct image URL
        if (url.includes('images.unsplash.com')) {
            const baseUrl = url.split('?')[0];
            return `${baseUrl}?auto=format&fit=crop&w=2000&q=80`;
        }

        // Try to extract Unsplash photo ID
        const photoId = extractUnsplashId(url);
        if (photoId) {
            console.log('Extracted photo ID:', photoId);
            return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=2000&q=80`;
        }

        // If it's not an Unsplash URL or we can't parse it, return the original
        return url;
    } catch (err) {
        console.error('Error converting URL:', err);
        return url;
    }
}

module.exports = { convertUnsplashUrl };