document.addEventListener('DOMContentLoaded', function() {


// ================================================
// BIRTHDAY COUNTDOWN AND CELEBRATION
// ================================================

// CHANGE THIS DATE AND TIME WHENEVER YOU WANT TO TEST.
//
// Format: YYYY-MM-DDTHH:MM:SS+05:30
// The +05:30 means Indian Standard Time.
//
// Example below: 22 December 2026, 12:00 PM IST.
const birthdayTarget = "2026-12-21T22:24:00+05:30";

const targetTime = new Date(birthdayTarget).getTime();

const countdownScreen = document.getElementById("countdown-screen");
const countdownContent = document.getElementById("countdownContent");
const countdownElement = document.getElementById("countdown");

const birthdayVideo = document.getElementById("birthdayVideo");
const birthdayHeroMessage = document.getElementById("birthdayHeroMessage");
const soundButton = document.getElementById("videoSoundToggle");

let celebrationStarted = false;

// Keep the video paused and hidden behind the countdown.
if (birthdayVideo) {
    birthdayVideo.pause();
}

// Format numbers with leading zeroes.
function formatCountdown(number) {
    return String(number).padStart(2, "0");
}

// Update countdown every second.
function updateBirthdayCountdown() {

    if (celebrationStarted) return;

    const now = Date.now();
    const difference = targetTime - now;

    if (difference <= 0) {
        startBirthdayCelebration();
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("cd-days").textContent = formatCountdown(days);
    document.getElementById("cd-hours").textContent = formatCountdown(hours);
    document.getElementById("cd-minutes").textContent = formatCountdown(minutes);
    document.getElementById("cd-seconds").textContent = formatCountdown(seconds);
}


// Create fireworks.
function createFirework(x, y) {

    const burst = document.createElement("div");
    burst.className = "firework-burst";
    burst.style.left = x + "%";
    burst.style.top = y + "%";

    const colors = [
        "#ff4f91",
        "#ffcf70",
        "#ffffff",
        "#ff83b7",
        "#f4a6ff",
        "#ffd6a5"
    ];

    for (let i = 0; i < 32; i++) {

        const particle = document.createElement("span");
        particle.className = "firework-particle";

        const angle = Math.random() * Math.PI * 2;
        const distance = 55 + Math.random() * 120;

        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        particle.style.setProperty("--tx", tx + "px");
        particle.style.setProperty("--ty", ty + "px");
        particle.style.setProperty(
            "--particle-color",
            colors[Math.floor(Math.random() * colors.length)]
        );

        burst.appendChild(particle);
    }

    document.getElementById("celebration-layer").appendChild(burst);

    setTimeout(() => burst.remove(), 1800);
}


// Create floating balloons.
function createBalloons() {

    const colors = [
        "#ff6b9d",
        "#ffb6c9",
        "#e84c8a",
        "#f5bd59",
        "#c58be8",
        "#ffffff"
    ];

    for (let i = 0; i < 18; i++) {

        const balloon = document.createElement("div");
        balloon.className = "celebration-balloon";

        balloon.style.left = Math.random() * 100 + "%";
        balloon.style.setProperty(
            "--balloon-color",
            colors[Math.floor(Math.random() * colors.length)]
        );

        balloon.style.setProperty(
            "--rise-duration",
            (5 + Math.random() * 5) + "s"
        );

        balloon.style.animationDelay = (Math.random() * 2) + "s";

        document.getElementById("celebration-layer").appendChild(balloon);
    }
}


// Create falling confetti.
function createConfetti() {

    const colors = [
        "#ff4f91",
        "#ffcf70",
        "#ffffff",
        "#f3a5c5",
        "#bd6bd6",
        "#ff8b61"
    ];

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("span");
        piece.className = "celebration-confetti";

        piece.style.left = Math.random() * 100 + "%";

        piece.style.setProperty(
            "--confetti-color",
            colors[Math.floor(Math.random() * colors.length)]
        );

        piece.style.setProperty(
            "--fall-duration",
            (3 + Math.random() * 4) + "s"
        );

        piece.style.animationDelay = (Math.random() * 2) + "s";

        document.getElementById("celebration-layer").appendChild(piece);
    }
}


// Start the birthday celebration.
function startBirthdayCelebration() {

    if (celebrationStarted) return;

    celebrationStarted = true;

    // Make countdown disappear.
    countdownScreen.classList.add("celebrating");

    // Launch balloons and confetti.
    createBalloons();
    createConfetti();

    // Fireworks at different positions.
    const fireworks = [
        [20, 25],
        [75, 20],
        [48, 35],
        [85, 48],
        [15, 55],
        [55, 15],
        [35, 42],
        [70, 60],
        [45, 20]
    ];

    fireworks.forEach((position, index) => {
        setTimeout(() => {
            createFirework(position[0], position[1]);
        }, index * 550);
    });

    // More fireworks during the celebration.
    let extraFireworks = 0;

    const fireworksInterval = setInterval(() => {

        createFirework(
            10 + Math.random() * 80,
            15 + Math.random() * 45
        );

        extraFireworks++;

        if (extraFireworks >= 7) {
            clearInterval(fireworksInterval);
        }

    }, 700);


    // After the celebration, reveal the birthday video and message.
    setTimeout(() => {

        // Start the background video.
        if (birthdayVideo) {
            birthdayVideo.play().catch(function () {});
        }

        // Reveal the sound button.
        if (soundButton) {
            soundButton.hidden = false;
        }

        // Show the animated birthday message.
        birthdayHeroMessage.hidden = false;
        birthdayHeroMessage.classList.add("show");

        // Fade away the separate countdown screen.
        countdownScreen.classList.add("leaving");

        // Remove the countdown screen after its fade animation.
        setTimeout(() => {
            countdownScreen.style.display = "none";
        }, 1600);

    }, 6500);

}


// Validate date and begin countdown.
if (!Number.isFinite(targetTime)) {

    console.error("Invalid birthdayTarget date. Check the date format.");

} else {

    updateBirthdayCountdown();

    if (!celebrationStarted) {
        setInterval(updateBirthdayCountdown, 1000);
    }

}


// ================================================
// END BIRTHDAY COUNTDOWN AND CELEBRATION
// ================================================


    // --- Initialize AOS (Animate on Scroll) ---
    AOS.init({
        duration: 800,
        once: true,
    });

    // --- Initialize LightGallery ---
    lightGallery(document.getElementById('lightgallery'), {
        speed: 500,
        download: false
    });

    // --- Hall of Fame Scroller ---
    const scroller = document.getElementById('hall-of-fame-scroller');
    const scrollLeftBtn = document.getElementById('scroll-left-btn');
    const scrollRightBtn = document.getElementById('scroll-right-btn');
    if (scroller && scrollLeftBtn && scrollRightBtn) {
        const card = scroller.querySelector('.snap-center');
        const cardWidth = card.offsetWidth + parseInt(getComputedStyle(card.parentElement).gap);

        scrollRightBtn.addEventListener('click', () => {
            scroller.scrollBy({ left: cardWidth, behavior: 'smooth' });
        });
        scrollLeftBtn.addEventListener('click', () => {
            scroller.scrollBy({ left: -cardWidth, behavior: 'smooth' });
        });
    }

    // --- Video Uploader ---
    const videoUploadInput = document.getElementById('video-upload');
    const videoPlayer = document.getElementById('video-player');
    const videoUploadLabel = document.getElementById('video-upload-label');

    if(videoUploadInput && videoPlayer && videoUploadLabel) {
        videoUploadLabel.addEventListener('click', () => {
            videoUploadInput.click();
        });

        videoUploadInput.addEventListener('change', (event) => {
            const file = event.target.files[0];
            if (file) {
                const videoURL = URL.createObjectURL(file);
                videoPlayer.src = videoURL;
                videoPlayer.classList.remove('hidden');
                videoUploadLabel.classList.add('hidden');
                videoPlayer.play();
            }
        });
    }


    // --- Sakura Petal Animation ---
    const canvas = document.getElementById('sakura-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let petals = [];
        const numPetals = 50;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        function Petal() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height * 2 - canvas.height;
            this.w = 25 + Math.random() * 15;
            this.h = 20 + Math.random() * 10;
            this.opacity = this.w / 40;
            this.flip = Math.random();
            this.xSpeed = 1.5 + Math.random() * 2;
            this.ySpeed = 1 + Math.random() * 1;
            this.flipSpeed = Math.random() * 0.03;
        }

        Petal.prototype.draw = function() {
            if (this.y > canvas.height || this.x > canvas.width) {
                this.x = -this.w;
                this.y = Math.random() * canvas.height * 2 - canvas.height;
                this.xSpeed = 1.5 + Math.random() * 2;
                this.ySpeed = 1 + Math.random() * 1;
                this.flip = Math.random();
            }
            ctx.globalAlpha = this.opacity;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.bezierCurveTo(this.x + this.w / 2, this.y - this.h / 2, this.x + this.w, this.y, this.x + this.w / 2, this.y + this.h / 2);
            ctx.bezierCurveTo(this.x, this.y + this.h, this.x - this.w / 2, this.y, this.x, this.y);
            ctx.closePath();
            ctx.fillStyle = '#FFB7C5';
            ctx.fill();
        }

        Petal.prototype.update = function() {
            this.x += this.xSpeed;
            this.y += this.ySpeed;
            this.flip += this.flipSpeed;
            this.draw();
        }

        function createPetals() {
            petals = [];
            for (let i = 0; i < numPetals; i++) {
                petals.push(new Petal());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            petals.forEach(petal => {
                petal.update();
            });
            requestAnimationFrame(animate);
        }

        createPetals();
        animate();
    }
});

