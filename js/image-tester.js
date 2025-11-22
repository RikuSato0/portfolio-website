/**
 * Image Path Tester
 * Run this in browser console to test image paths
 */
function testImagePath(path) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve({ path, status: 'success', loaded: true });
        img.onerror = () => resolve({ path, status: 'failed', loaded: false });
        img.src = path;
    });
}

async function testAllImagePaths() {
    const paths = [
        'images/ferris.jpg',
        './images/ferris.jpg',
        '../images/ferris.jpg',
        'ferris.jpg',
        './ferris.jpg',
        'images/jermaine.jpg', // fallback
        './images/jermaine.jpg'
    ];
    
    console.log('Testing image paths...');
    for (const path of paths) {
        const result = await testImagePath(path);
        console.log(`${result.status.toUpperCase()}: ${result.path}`);
    }
}

// Run the test
testAllImagePaths();
