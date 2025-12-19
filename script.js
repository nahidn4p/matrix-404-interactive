// Matrix Rain Effect
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()*&^%+-/~[]{}|;:,.<>?";
const matrixArray = matrix.split("");

const fontSize = 14;
const columns = canvas.width / fontSize;

const drops = [];
for (let x = 0; x < columns; x++) {
    drops[x] = 1;
}

function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00ff00';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}

setInterval(drawMatrix, 35);

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const newColumns = canvas.width / fontSize;
    drops.length = 0;
    for (let x = 0; x < newColumns; x++) {
        drops[x] = 1;
    }
});

// ASCII Emoji with Eye Tracking and Face Following
const emojiElement = document.getElementById('emoji');
const emojiContainer = document.getElementById('emoji-container');
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;
let faceRotation = 0;
let faceScale = 1;

// Base ASCII angry emoji
const baseEmoji = [
    "        ╔════════════════════════════════════╗",
    "        ║                                    ║",
    "        ║                                    ║",
    "        ║         ╔════════════════╗         ║",
    "        ║         ║                ║         ║",
    "        ║         ║                ║         ║",
    "        ║    ╔═══╝                ╚═══╗     ║",
    "        ║    ║                        ║     ║",
    "        ║    ║   ╔═══════╗  ╔═══════╗  ║     ║",
    "        ║    ║   ║       ║  ║       ║  ║     ║",
    "        ║    ║   ║   O   ║  ║   O   ║  ║     ║",
    "        ║    ║   ║       ║  ║       ║  ║     ║",
    "        ║    ║   ╚═══════╝  ╚═══════╝  ║     ║",
    "        ║    ║                        ║     ║",
    "        ║    ║                        ║     ║",
    "        ║    ║   ╔═══════════════════╗ ║     ║",
    "        ║    ║   ║                   ║ ║     ║",
    "        ║    ║   ║                   ║ ║     ║",
    "        ║    ║   ╚═══════════════════╝ ║     ║",
    "        ║    ║                        ║     ║",
    "        ║    ╚════════════════════════╝     ║",
    "        ║                                    ║",
    "        ║                                    ║",
    "        ╚════════════════════════════════════╝"
];

// Eye positions in the emoji (line indices and character positions)
const leftEye = { line: 10, char: 18 };   // Left eye position
const rightEye = { line: 10, char: 28 };  // Right eye position

function updateEmoji() {
    // Calculate face position - follow cursor horizontally
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    
    // Calculate target position (face follows cursor, but stays within bounds)
    // Map cursor X position to face X offset (-200px to +200px range)
    const normalizedX = (mouseX / windowWidth) * 2 - 1; // -1 to 1
    targetX = normalizedX * 200; // Max 200px offset
    
    // Face also follows cursor vertically slightly
    const normalizedY = (mouseY / windowHeight) * 2 - 1;
    targetY = normalizedY * 100; // Max 100px offset
    
    // Smooth interpolation for face movement
    currentX += (targetX - currentX) * 0.1;
    currentY += (targetY - currentY) * 0.1;
    
    // Calculate rotation based on cursor position (tilt towards cursor)
    const rotationAmount = normalizedX * 15; // Max 15 degrees
    faceRotation += (rotationAmount - faceRotation) * 0.1;
    
    // Calculate scale based on distance from center (zoom effect)
    const distanceFromCenter = Math.sqrt(
        Math.pow(normalizedX, 2) + Math.pow(normalizedY, 2)
    );
    const targetScale = 1 + distanceFromCenter * 0.2; // Scale up to 1.2x
    faceScale += (targetScale - faceScale) * 0.1;
    
    // Apply transforms to face container
    emojiContainer.style.transform = `
        translateX(${currentX}px) 
        translateY(${currentY}px) 
        rotate(${faceRotation}deg) 
        scale(${faceScale})
    `;
    
    // Calculate eye tracking relative to face center
    const rect = emojiContainer.getBoundingClientRect();
    const emojiCenterX = rect.left + rect.width / 2;
    const emojiCenterY = rect.top + rect.height / 2;
    
    // Calculate relative position from emoji center
    const relX = mouseX - emojiCenterX;
    const relY = mouseY - emojiCenterY;
    
    // Calculate distance and angle
    const distance = Math.sqrt(relX * relX + relY * relY);
    const angle = Math.atan2(relY, relX);
    
    // Calculate eye offset (limit movement within eye socket)
    const maxOffset = 3;
    const eyeOffsetX = Math.cos(angle) * Math.min(distance / 30, maxOffset);
    
    // Create emoji with updated eye positions
    const updatedEmoji = baseEmoji.map((line, lineIndex) => {
        if (lineIndex !== leftEye.line) {
            return line;
        }
        
        // Update both eyes on the same line
        let newLine = line.split('');
        
        // Calculate new eye positions (limit movement to ±2 characters)
        const leftEyeX = Math.round(leftEye.char + eyeOffsetX);
        const rightEyeX = Math.round(rightEye.char + eyeOffsetX);
        
        // Clamp positions within eye socket bounds
        const leftEyePos = Math.max(leftEye.char - 2, Math.min(leftEyeX, leftEye.char + 2));
        const rightEyePos = Math.max(rightEye.char - 2, Math.min(rightEyeX, rightEye.char + 2));
        
        // Restore original line first
        newLine = baseEmoji[lineIndex].split('');
        
        // Place eyes at new positions
        if (leftEyePos >= 0 && leftEyePos < newLine.length) {
            newLine[leftEyePos] = 'O';
        }
        if (rightEyePos >= 0 && rightEyePos < newLine.length && rightEyePos !== leftEyePos) {
            newLine[rightEyePos] = 'O';
        }
        
        return newLine.join('');
    });
    
    emojiElement.textContent = updatedEmoji.join('\n');
}

// Track mouse movement
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    updateEmoji();
});

// Initialize emoji
updateEmoji();

// Smooth continuous animation with requestAnimationFrame
function animate() {
    updateEmoji();
    requestAnimationFrame(animate);
}
animate();

