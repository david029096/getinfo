// ================================
// CUSTOM CURSOR
// ================================
const cursor = document.querySelector('.custom-cursor');
const cursorGlow = document.querySelector('.cursor-glow');
let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;
let glowX = 0;
let glowY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// Smooth cursor follow
function animateCursor() {
    const speed = 0.15;
    const glowSpeed = 0.08;
    
    cursorX += (mouseX - cursorX) * speed;
    cursorY += (mouseY - cursorY) * speed;
    
    glowX += (mouseX - glowX) * glowSpeed;
    glowY += (mouseY - glowY) * glowSpeed;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
    
    requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effects
document.querySelectorAll('button, a, input, select').forEach(element => {
    element.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
    });
    
    element.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
    });
});

// Cursor click effect
document.addEventListener('click', () => {
    cursor.classList.add('click');
    setTimeout(() => {
        cursor.classList.remove('click');
    }, 600);
    
    // Create spark effect
    createSparks(mouseX, mouseY);
});

function createSparks(x, y) {
    for (let i = 0; i < 8; i++) {
        const spark = document.createElement('div');
        spark.style.position = 'fixed';
        spark.style.left = x + 'px';
        spark.style.top = y + 'px';
        spark.style.width = '4px';
        spark.style.height = '4px';
        spark.style.background = '#FFD700';
        spark.style.borderRadius = '50%';
        spark.style.pointerEvents = 'none';
        spark.style.zIndex = '10001';
        document.body.appendChild(spark);
        
        const angle = (Math.PI * 2 * i) / 8;
        const velocity = 50 + Math.random() * 50;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        animateSpark(spark, x, y, vx, vy);
    }
}

function animateSpark(spark, startX, startY, vx, vy) {
    let currentX = startX;
    let currentY = startY;
    let opacity = 1;
    let frame = 0;
    const maxFrames = 30;
    
    function update() {
        frame++;
        currentX += vx / 10;
        currentY += vy / 10;
        opacity = 1 - (frame / maxFrames);
        
        spark.style.left = currentX + 'px';
        spark.style.top = currentY + 'px';
        spark.style.opacity = opacity;
        
        if (frame < maxFrames) {
            requestAnimationFrame(update);
        } else {
            spark.remove();
        }
    }
    
    update();
}

// ================================
// PAGE TRANSITIONS
// ================================
const heroSection = document.getElementById('hero');
const formSection = document.getElementById('formSection');
const successSection = document.getElementById('successSection');
const joinBtn = document.getElementById('joinBtn');
const registrationForm = document.getElementById('registrationForm');

// JOIN NOW button click
joinBtn.addEventListener('click', () => {
    heroSection.classList.remove('active');
    formSection.classList.add('active');
    
    // Focus first input after animation
    setTimeout(() => {
        document.getElementById('fullName').focus();
    }, 300);
});

// ================================
// FORM HANDLING
// ================================
const fullNameInput = document.getElementById('fullName');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const countryCodeSelect = document.getElementById('countryCode');

// Phone number formatting
phoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 0) {
        if (value.length <= 3) {
            e.target.value = value;
        } else if (value.length <= 6) {
            e.target.value = value.slice(0, 3) + ' ' + value.slice(3);
        } else {
            e.target.value = value.slice(0, 3) + ' ' + value.slice(3, 6) + ' ' + value.slice(6, 10);
        }
    }
});

// Enhanced input focus effects
document.querySelectorAll('.form-group input, .form-group select').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
        this.parentElement.style.transition = 'transform 0.3s ease';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
});

// Form submission
registrationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
        fullName: fullNameInput.value.trim(),
        phone: phoneInput.value.trim(), // Only the phone number, no country code
        email: emailInput.value.trim(),
        timestamp: new Date().toISOString()
    };
    
    // Validate
    if (!formData.fullName || !formData.phone || !formData.email) {
        alert('Please fill in all fields');
        return;
    }
    
    // Save to localStorage (you can replace this with actual API call)
    savePlayerData(formData);
    
    // Show success section
    formSection.classList.remove('active');
    successSection.classList.add('active');
    
    // Start celebration animations
    setTimeout(() => {
        startConfetti();
        triggerFireworks();
    }, 300);
    
    // Auto redirect after 5 seconds
    setTimeout(() => {
        window.location.href = 'https://www.facebook.com/winxjackpotofficial';
    }, 5000);
});

// Save player data to Google Sheets
function savePlayerData(data) {
    // Google Apps Script Web App URL
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx2cVQZiHZ3YF_yfBBSc5NmvM8bKy-HP-5-Ybn8YWtPHgOZIbfsdvq4ihdM4ZSQ7AXL/exec';
    
    // If URL is not configured, fallback to localStorage
    if (GOOGLE_SCRIPT_URL === 'YOUR_GOOGLE_SCRIPT_WEB_APP_URL_HERE') {
        console.warn('⚠️ Google Sheets URL not configured. Using localStorage fallback.');
        console.warn('📖 See GOOGLE-SHEETS-SETUP.md for setup instructions.');
        
        // Fallback to localStorage
        let players = JSON.parse(localStorage.getItem('players') || '[]');
        players.push(data);
        localStorage.setItem('players', JSON.stringify(players));
        return;
    }
    
    // Send data to Google Sheets
    fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Important: no-cors mode for Google Apps Script
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(() => {
        console.log('✅ Player data saved to Google Sheets:', data);
    })
    .catch(error => {
        console.error('❌ Error saving to Google Sheets:', error);
        // Fallback to localStorage on error
        let players = JSON.parse(localStorage.getItem('players') || '[]');
        players.push(data);
        localStorage.setItem('players', JSON.stringify(players));
        console.log('📦 Data saved to localStorage as backup');
    });
}

// ================================
// CONFETTI ANIMATION
// ================================
function startConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confettiCount = 150;
    const confetti = [];
    
    const colors = ['#FFD700', '#FFA500', '#FF69B4', '#9D4EDD', '#00FFFF', '#FF1493'];
    
    class ConfettiPiece {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height - canvas.height;
            this.size = Math.random() * 10 + 5;
            this.speedY = Math.random() * 3 + 2;
            this.speedX = Math.random() * 2 - 1;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 10 - 5;
        }
        
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;
            
            if (this.y > canvas.height) {
                this.y = -20;
                this.x = Math.random() * canvas.width;
            }
        }
        
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }
    
    // Create confetti pieces
    for (let i = 0; i < confettiCount; i++) {
        confetti.push(new ConfettiPiece());
    }
    
    // Animation loop
    let animationId;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confetti.forEach(piece => {
            piece.update();
            piece.draw();
        });
        
        animationId = requestAnimationFrame(animate);
    }
    
    animate();
    
    // Stop after 10 seconds
    setTimeout(() => {
        cancelAnimationFrame(animationId);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 10000);
}

// ================================
// FIREWORKS EFFECT
// ================================
function triggerFireworks() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    
    class Particle {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;
            this.color = color;
            this.velocity = {
                x: (Math.random() - 0.5) * 8,
                y: (Math.random() - 0.5) * 8
            };
            this.alpha = 1;
            this.decay = Math.random() * 0.03 + 0.01;
        }
        
        update() {
            this.velocity.y += 0.1; // gravity
            this.x += this.velocity.x;
            this.y += this.velocity.y;
            this.alpha -= this.decay;
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }
    
    const fireworkColors = ['#FFD700', '#FFA500', '#FF69B4', '#9D4EDD', '#00FFFF'];
    const fireworks = [];
    
    function createFirework() {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height / 2;
        const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
        
        for (let i = 0; i < 50; i++) {
            fireworks.push(new Particle(x, y, color));
        }
    }
    
    // Create multiple fireworks
    for (let i = 0; i < 5; i++) {
        setTimeout(() => createFirework(), i * 400);
    }
    
    function animateFireworks() {
        fireworks.forEach((particle, index) => {
            particle.update();
            particle.draw();
            
            if (particle.alpha <= 0) {
                fireworks.splice(index, 1);
            }
        });
        
        if (fireworks.length > 0) {
            requestAnimationFrame(animateFireworks);
        }
    }
    
    animateFireworks();
}

// ================================
// SPARKLE EFFECT
// ================================
function createSparkles() {
    setInterval(() => {
        if (successSection.classList.contains('active')) {
            const sparkle = document.createElement('div');
            sparkle.style.position = 'fixed';
            sparkle.style.left = Math.random() * window.innerWidth + 'px';
            sparkle.style.top = Math.random() * window.innerHeight + 'px';
            sparkle.style.width = '5px';
            sparkle.style.height = '5px';
            sparkle.style.background = '#FFD700';
            sparkle.style.borderRadius = '50%';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '150';
            sparkle.style.animation = 'sparkleAnim 1s ease-out forwards';
            document.body.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 1000);
        }
    }, 200);
}

// Add sparkle animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkleAnim {
        0% { transform: scale(0); opacity: 1; }
        50% { transform: scale(1); opacity: 1; }
        100% { transform: scale(0); opacity: 0; }
    }
`;
document.head.appendChild(style);

createSparkles();

// ================================
// COIN ANIMATION
// ================================
function animateCoins() {
    const coins = document.querySelectorAll('.coin');
    coins.forEach((coin, index) => {
        setTimeout(() => {
            coin.style.animation = 'none';
            setTimeout(() => {
                coin.style.animation = 'coinDrop 1s ease-out forwards';
            }, 10);
        }, index * 200);
    });
}

// Trigger coin animation when success section is active
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.target.classList.contains('active')) {
            if (mutation.target.id === 'successSection') {
                setTimeout(animateCoins, 100);
            }
        }
    });
});

observer.observe(successSection, { attributes: true, attributeFilter: ['class'] });

// ================================
// PLAY NOW BUTTON
// ================================
document.getElementById('playNowBtn').addEventListener('click', (e) => {
    // Create explosion effect before redirect
    createExplosion(e.clientX, e.clientY);
});

function createExplosion(x, y) {
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '10px';
        particle.style.height = '10px';
        particle.style.background = '#FFD700';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '10001';
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 30;
        const velocity = 100 + Math.random() * 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        animateExplosionParticle(particle, x, y, vx, vy);
    }
}

function animateExplosionParticle(particle, startX, startY, vx, vy) {
    let currentX = startX;
    let currentY = startY;
    let opacity = 1;
    let scale = 1;
    let frame = 0;
    const maxFrames = 60;
    
    function update() {
        frame++;
        currentX += vx / 20;
        currentY += vy / 20 + frame * 0.5; // gravity
        opacity = 1 - (frame / maxFrames);
        scale = 1 + (frame / maxFrames);
        
        particle.style.left = currentX + 'px';
        particle.style.top = currentY + 'px';
        particle.style.opacity = opacity;
        particle.style.transform = `scale(${scale})`;
        
        if (frame < maxFrames) {
            requestAnimationFrame(update);
        } else {
            particle.remove();
        }
    }
    
    update();
}

// ================================
// RESPONSIVE ADJUSTMENTS
// ================================
window.addEventListener('resize', () => {
    const canvas = document.getElementById('confettiCanvas');
    if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});

// ================================
// PERFORMANCE OPTIMIZATION
// ================================
// Reduce animations on low-end devices
if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    document.body.classList.add('low-performance');
}

// ================================
// CONSOLE MESSAGE (Easter Egg)
// ================================
console.log('%c🎰 WINX JACKPOT 💎', 'font-size: 30px; font-weight: bold; color: #FFD700; text-shadow: 0 0 10px #FFD700;');
console.log('%cWelcome to the winners circle! 🎉', 'font-size: 16px; color: #9D4EDD;');
console.log('%cYour $5 Free Play is waiting...', 'font-size: 14px; color: #FFA500;');

// ================================
// PAGE LOAD ANIMATION
// ================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});
