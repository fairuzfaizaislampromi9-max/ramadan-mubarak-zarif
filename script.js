document.addEventListener('DOMContentLoaded', () => {
    initStars();
    initCountdown();
    initDuaGenerator();
});

/* --- Star Animation (Canvas) --- */
function initStars() {
    const canvas = document.getElementById('stars-canvas');
    const ctx = canvas.getContext('2d');
    let width, height;
    let stars = [];

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    }
    window.addEventListener('resize', resize);
    resize();

    class Star {
        constructor() {
            this.reset();
            this.y = Math.random() * height;
        }

        reset() {
            this.x = Math.random() * width;
            this.y = -10;
            this.size = Math.random() * 3 + 2; // Slightly larger for "cute" look
            this.speed = Math.random() * 0.5 + 0.2;
            this.opacity = Math.random() * 0.5 + 0.3;
            this.isLantern = Math.random() > 0.90; // 10% chance
        }

        update() {
            this.y += this.speed;
            if (this.y > height) {
                this.reset();
            }
        }

        draw() {
            // Colors suitable for light background
            ctx.fillStyle = this.isLantern ? '#F4C430' : `rgba(255, 255, 255, ${this.opacity})`;
            ctx.beginPath();

            if (this.isLantern) {
                // Diamond lantern shape
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(this.x + 3, this.y + 4);
                ctx.lineTo(this.x, this.y + 8);
                ctx.lineTo(this.x - 3, this.y + 4);
            } else {
                // Round star
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            }
            ctx.fill();
        }
    }

    // Initialize stars
    for (let i = 0; i < 80; i++) {
        stars.push(new Star());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        stars.forEach(star => {
            star.update();
            star.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

/* --- Countdown Timer --- */
function initCountdown() {
    const timerDisplay = document.getElementById('timer');
    const iftarLabel = document.getElementById('iftar-time-label');

    // Set mock Iftar
    let iftarTime = new Date();
    iftarTime.setHours(18, 0, 0, 0);

    const now = new Date();
    if (now > iftarTime) {
        iftarTime.setDate(iftarTime.getDate() + 1);
        iftarLabel.textContent = "Next Iftar at 6:00 PM Tomorrow";
    } else {
        iftarLabel.textContent = "Iftar at 6:00 PM Today";
    }

    function updateTimer() {
        const currentTime = new Date();
        const diff = iftarTime - currentTime;

        if (diff <= 0) {
            timerDisplay.textContent = "Yum Time! 😋"; // Cute update
            return;
        }

        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        timerDisplay.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    setInterval(updateTimer, 1000);
    updateTimer();
}

/* --- Dua Generator --- */
const duas = [
    "May our hearts be as light as a cloud ☁️",
    "Ya Allah, bless our home with endless giggles and peace ✨",
    "May this fast bring us closer than ever 💕",
    "O Allah, grant us the sweetness of faith (and dates!) 🍯",
    "Keep my favorite person (You!) safe and happy 🛡️",
    "May our table be full of blessings tonight 🍽️"
];

function initDuaGenerator() {
    const btn = document.getElementById('dua-btn');
    const display = document.getElementById('dua-display');
    const text = document.getElementById('dua-text');

    btn.addEventListener('click', () => {
        const randomIndex = Math.floor(Math.random() * duas.length);
        const selectedDua = duas[randomIndex];

        display.classList.remove('hidden');
        display.classList.remove('show');
        void display.offsetWidth;

        text.innerHTML = `"${selectedDua}"`; // innerHTML for emojis
        display.classList.add('show');
    });
}
