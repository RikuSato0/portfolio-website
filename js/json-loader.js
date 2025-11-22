/**
 * Simple JSON Data Loader for Original Index.html
 * This script makes the original static HTML work with JSON data
 */
document.addEventListener('DOMContentLoaded', async function() {
    try {
        // Load portfolio data
        const response = await fetch('data/portfolio.json');
        const data = await response.json();
        
        // Update page title and meta tags
        document.title = data.siteSettings.title;
        document.querySelector('meta[name="description"]').setAttribute('content', data.siteSettings.description);
        document.querySelector('meta[name="keywords"]').setAttribute('content', data.siteSettings.keywords);
        document.querySelector('meta[name="author"]').setAttribute('content', data.siteSettings.author);
        
        // Update profile image with comprehensive error handling
        const profileImage = document.querySelector('.profile .slide');
        if (profileImage && data.personalInfo.profileImage) {
            console.log('=== IMAGE LOADING DEBUG ===');
            console.log('Current URL:', window.location.href);
            console.log('Base URL:', window.location.origin);
            console.log('Pathname:', window.location.pathname);
            console.log('Attempting to load profile image:', data.personalInfo.profileImage);
            
            // Function to set background image
            const setBackgroundImage = (imagePath) => {
                profileImage.style.backgroundImage = `url(${imagePath})`;
                console.log('✅ Profile image set to:', imagePath);
            };
            
            // Function to test image loading
            const testImageLoad = (imagePath) => {
                return new Promise((resolve) => {
                    const img = new Image();
                    img.onload = () => resolve({ success: true, path: imagePath });
                    img.onerror = () => resolve({ success: false, path: imagePath });
                    img.src = imagePath;
                });
            };
            
            // Get the current page URL to determine the correct base path
            const currentUrl = window.location.href;
            const baseUrl = currentUrl.substring(0, currentUrl.lastIndexOf('/') + 1);
            
            // Try loading the image with multiple path variations
            const imagePaths = [
                data.personalInfo.profileImage, // Original path from JSON
                baseUrl + 'images/jermaine.jpg',  // Full URL path
                './images/jermaine.jpg',          // Relative path with ./
                'images/jermaine.jpg',           // Relative path without ./
                '/images/jermaine.jpg',          // Absolute path
                baseUrl + 'jermaine.jpg',        // Direct file name with base URL
                './jermaine.jpg',               // Direct file name
                'jermaine.jpg'                  // Direct file name without ./
            ];
            
            // Try each path until one works
            const tryLoadImage = async () => {
                for (const path of imagePaths) {
                    console.log('Testing path:', path);
                    const result = await testImageLoad(path);
                    
                    if (result.success) {
                        setBackgroundImage(result.path);
                        return; // Success! Exit the function
                    } else {
                        console.log('❌ Failed to load:', path);
                    }
                }
                
                // If all paths fail, use a fallback
                console.error('🚨 All image paths failed. Using fallback image.');
                profileImage.style.backgroundImage = 'url(images/jermaine.jpg)';
            };
            
            // Start the image loading process
            tryLoadImage();
        }
        
        // Update name and titles
        updateTextContent('.profile .title', data.personalInfo.name);
        updateTextContent('.profile .subtitle .typing-title p', data.personalInfo.subtitle);
        
        // Update about description
        updateTextContent('.about .text-box p', data.personalInfo.description);
        
        // Update social links
        const githubLink = document.querySelector('.social a[href*="github"]');
        const linkedinLink = document.querySelector('.social a[href*="linkedin"]');
        
        if (githubLink && data.personalInfo.socialLinks.github) {
            githubLink.href = data.personalInfo.socialLinks.github;
        }
        if (linkedinLink && data.personalInfo.socialLinks.linkedin) {
            linkedinLink.href = data.personalInfo.socialLinks.linkedin;
        }
        
        // Update CV link
        const cvLink = document.querySelector('.lnks a[href*="drive.google.com"]');
        if (cvLink && data.personalInfo.cvUrl) {
            cvLink.href = data.personalInfo.cvUrl;
        }
        
        // Update contact information
        const contactInfo = document.querySelector('.info-list ul');
        if (contactInfo) {
            contactInfo.innerHTML = `
                <li><strong>Address . . . . .</strong> ${data.personalInfo.location}</li>
                <li><strong>Email . . . . .</strong> ${data.personalInfo.email}</li>
                <li><strong>Freelance . . . . .</strong> ${data.personalInfo.freelance}</li>
            `;
        }
        
        // Update contact form
        const form = document.querySelector('.contact_form form');
        if (form && data.contactForm.action) {
            form.action = data.contactForm.action;
            form.method = data.contactForm.method;
        }
        
        console.log('Portfolio data loaded successfully!');
        
    } catch (error) {
        console.error('Error loading portfolio data:', error);
        // Fallback: show error message or keep original content
    }
});

/**
 * Helper function to update text content
 */
function updateTextContent(selector, text) {
    const element = document.querySelector(selector);
    if (element && text) {
        element.textContent = text;
    }
}
