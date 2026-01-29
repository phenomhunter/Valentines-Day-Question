const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
let clickCount = 0;

// Array of sizes for the Yes button to grow (more controlled sizes)
const sizes = [
    { fontSize: '1.1rem', padding: '12px 35px' },
    { fontSize: '1.3rem', padding: '15px 45px' },
    { fontSize: '1.6rem', padding: '18px 55px' },
    { fontSize: '2rem', padding: '22px 70px' },
    { fontSize: '2.5rem', padding: '28px 90px' },
    { fontSize: '3rem', padding: '35px 110px' },
    { fontSize: '4rem', padding: '45px 140px' }
];

// When "No" is clicked
noBtn.addEventListener('click', function() {
    clickCount++;
    
    // Make No button absolutely positioned after first click
    if (clickCount === 1) {
        noBtn.style.position = 'absolute';
    }
    
    // Add grow animation
    yesBtn.classList.add('grow');
    setTimeout(() => {
        yesBtn.classList.remove('grow');
    }, 500);
    
    // Increase Yes button size
    if (clickCount < sizes.length) {
        const size = sizes[clickCount - 1];
        yesBtn.style.fontSize = size.fontSize;
        yesBtn.style.padding = size.padding;
    }
    
    // After certain clicks, make Yes button cover everything
    if (clickCount >= sizes.length) {
        yesBtn.style.position = 'fixed';
        yesBtn.style.top = '0';
        yesBtn.style.left = '0';
        yesBtn.style.width = '100vw';
        yesBtn.style.height = '100vh';
        yesBtn.style.borderRadius = '0';
        yesBtn.style.zIndex = '9999';
        yesBtn.style.fontSize = '5rem';
        noBtn.style.display = 'none';
    }
    
    // Move No button to random position
    moveNoButton();
});

// When "Yes" is clicked
yesBtn.addEventListener('click', function() {
    window.location.href = 'success.html';
});

// Function to move No button randomly
function moveNoButton() {
    const container = document.querySelector('.button-container');
    const containerRect = container.getBoundingClientRect();
    
    // Random position within a larger area
    const maxX = 150;  // pixels to move left/right
    const maxY = 100;  // pixels to move up/down
    
    const randomX = (Math.random() - 0.5) * maxX;
    const randomY = (Math.random() - 0.5) * maxY;
    
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
}