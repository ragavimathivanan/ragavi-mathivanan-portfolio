
// DARK / LIGHT THEME
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light");
        themeToggle.textContent =
            document.body.classList.contains("light") ? "☀" : "☾";
    });
}

// NAVBAR ACTIVE SECTION
const sections = document.querySelectorAll(
    "header[id], main section[id]"
);

const navLinks = document.querySelectorAll(".nav-link");

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );
            });
        }
    });
}, { rootMargin: "-30% 0px -60% 0px" });

sections.forEach(section => navObserver.observe(section));

// SCROLL REVEAL EFFECT
const revealElements = document.querySelectorAll(
    ".section, .skill-card, .project-card, .stat-card, .certificate-card"
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.08 });

revealElements.forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});


/* CONTACT SCROLL ANIMATION */

const contactItems = document.querySelectorAll(".contact-item");

const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const index = [...contactItems].indexOf(entry.target);

            setTimeout(() => {
                entry.target.classList.add("show");
            }, index * 150);

            contactObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

contactItems.forEach(item => {
    contactObserver.observe(item);
});

// ABOUT ME SLIDESHOW

const aboutSlides = document.querySelectorAll(".about-slide");

let currentAboutSlide = 0;

if (aboutSlides.length > 1) {
    setInterval(() => {

        aboutSlides[currentAboutSlide].classList.remove("active");

        currentAboutSlide =
            (currentAboutSlide + 1) % aboutSlides.length;

        aboutSlides[currentAboutSlide].classList.add("active");

    }, 4000);
}
/* =================================
   3D TILT + ANIMATED BORDER
================================= */

const premiumCards = document.querySelectorAll(
    ".skill-card, .project-card, .certificate-card, .stat-card"
);

premiumCards.forEach(card => {
    card.classList.add("tilt-card", "animated-border");

    card.addEventListener("mousemove", (e) => {
        if (window.matchMedia("(hover: none)").matches) return;

        const rect = card.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * 12;
        const rotateX = (0.5 - y) * 12;

        card.style.setProperty("--tilt-x", `${rotateX}deg`);
        card.style.setProperty("--tilt-y", `${rotateY}deg`);
    });

    card.addEventListener("mouseleave", () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
    });
});


/* =================================
   FLOATING YELLOW PARTICLES
================================= */

const canvas = document.createElement("canvas");
canvas.id = "particle-canvas";
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const count = window.innerWidth < 600 ? 18 : 40;

    particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        speed: Math.random() * 0.5 + 0.2,
        opacity: Math.random() * 0.5 + 0.2
    }));
}

// FIREFLY BACKGROUND EFFECT

const fireflyCanvas = document.createElement("canvas");
fireflyCanvas.id = "firefly-canvas";
document.body.prepend(fireflyCanvas);

const fireflyCtx = fireflyCanvas.getContext("2d");

let fireflies = [];

function resizeFireflies() {
    fireflyCanvas.width = window.innerWidth;
    fireflyCanvas.height = window.innerHeight;

    const count = window.innerWidth < 600 ? 15 : 30;

    fireflies = Array.from({ length: count }, () => ({
        x: Math.random() * fireflyCanvas.width,
        y: Math.random() * fireflyCanvas.height,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        opacity: Math.random(),
        pulse: Math.random() * 0.02 + 0.005
    }));
}

// CONNECTED NETWORK BACKGROUND

const networkCanvas = document.createElement("canvas");
networkCanvas.id = "network-canvas";
document.body.prepend(networkCanvas);

const networkCtx = networkCanvas.getContext("2d");

let networkPoints = [];

function resizeNetwork() {
    networkCanvas.width = window.innerWidth;
    networkCanvas.height = window.innerHeight;

    const count = window.innerWidth < 600 ? 25 : 55;

    networkPoints = Array.from({ length: count }, () => ({
        x: Math.random() * networkCanvas.width,
        y: Math.random() * networkCanvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5
    }));
}

function animateNetwork() {
    networkCtx.clearRect(
        0, 0,
        networkCanvas.width,
        networkCanvas.height
    );

    networkPoints.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > networkCanvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > networkCanvas.height) p.vy *= -1;

        networkCtx.beginPath();
        networkCtx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        networkCtx.fillStyle = "rgba(211, 192, 0, 0.8)";
        networkCtx.fill();

        for (let j = i + 1; j < networkPoints.length; j++) {
            const other = networkPoints[j];

            const dx = p.x - other.x;
            const dy = p.y - other.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 130) {
                networkCtx.beginPath();
                networkCtx.moveTo(p.x, p.y);
                networkCtx.lineTo(other.x, other.y);

                networkCtx.strokeStyle =
                    `rgba(211, 192, 0, ${0.18 * (1 - distance / 130)})`;

                networkCtx.lineWidth = 0.7;
                networkCtx.stroke();
            }
        }
    });

    requestAnimationFrame(animateNetwork);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    resizeNetwork();
    animateNetwork();
    window.addEventListener("resize", resizeNetwork);
}