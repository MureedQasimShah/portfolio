document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('toggle');
    });

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('toggle');
            }
        });
    });

    // Scroll Animation Observer
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.skill-card, .timeline-item, .section-title').forEach(el => {
        el.classList.add('fade-in-up'); // Add base class for animation
        observer.observe(el);
    });
});

// Add this to style.css dynamically for animation classes if not already present
const style = document.createElement('style');
style.textContent = `
    .fade-in-up {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    
    .fade-in-up.animate {
        opacity: 1;
        transform: translateY(0);
    }

    /* Mobile Nav Active State */
    @media (max-width: 768px) {
        .nav-links.active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 70px;
            left: 0;
            width: 100%;
            background: rgba(10, 15, 28, 0.95);
            padding: 2rem;
            text-align: center;
            backdrop-filter: blur(10px);
        }
    }
`;
document.head.appendChild(style);

/* Gallery Carousel Logic */
function moveSlide(step, btn) {
    const gallery = btn.closest('.project-gallery');
    const images = gallery.querySelectorAll('.gallery-img');
    let activeIndex = Array.from(images).findIndex(img => img.classList.contains('active'));

    // Remove active class from current
    images[activeIndex].classList.remove('active');

    // Calculate next index
    let nextIndex = activeIndex + step;
    if (nextIndex >= images.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = images.length - 1;

    // Add active class to new
    images[nextIndex].classList.add('active');
}

/* Lightbox Modal Logic */
let currentLightboxImages = [];
let currentLightboxIndex = 0;

function openModal(img) {
    const modal = document.getElementById('lightbox');
    const modalImg = document.getElementById('lightbox-img');

    // Get all images from the parent gallery container
    const gallery = img.closest('.gallery-container');
    const images = gallery.querySelectorAll('.gallery-img');

    // Store sources and find current index
    currentLightboxImages = Array.from(images).map(image => image.src);
    currentLightboxIndex = Array.from(images).indexOf(img);

    modal.style.display = "block";
    modalImg.src = currentLightboxImages[currentLightboxIndex];

    // Disable scroll on body
    document.body.style.overflow = 'hidden';
}

function changeLightboxImage(step) {
    currentLightboxIndex += step;

    // Circular navigation
    if (currentLightboxIndex >= currentLightboxImages.length) {
        currentLightboxIndex = 0;
    } else if (currentLightboxIndex < 0) {
        currentLightboxIndex = currentLightboxImages.length - 1;
    }

    const modalImg = document.getElementById('lightbox-img');
    modalImg.src = currentLightboxImages[currentLightboxIndex];
}

function closeModal() {
    const modal = document.getElementById('lightbox');
    modal.style.display = "none";
    // Enable scroll on body
    document.body.style.overflow = 'auto';
}

// Close modal with Escape key and Navigate with Arrow keys
document.addEventListener('keydown', function (event) {
    if (event.key === "Escape") {
        closeModal();
    } else if (document.getElementById('lightbox').style.display === "block") {
        if (event.key === "ArrowLeft") {
            changeLightboxImage(-1);
        } else if (event.key === "ArrowRight") {
            changeLightboxImage(1);
        }
    }
});

/* Terminal Typing Effect */
const terminalBody = document.getElementById('terminal-body');

const commands = [
    { text: "whoami", output: "Mureed Qasim Shah - Senior DevOps Engineer" },
    { text: "cat skills.txt | grep major", output: "AWS, Kubernetes, Terraform, ArgoCD, Python, Jenkins" },
    { text: "uptime", output: "3+ Years of Experience \n(Running on Caffeine & Cloud ☁️)" },
    { text: "wget resume.pdf", output: '<a href="Qasim_DevOps_Resume.pdf" class="download-link" download><i class="fa-solid fa-download"></i> Download Resume</a>' }
];

async function typeCommand(command, delay = 50) {
    const line = document.createElement('div');
    line.className = 'command-line';
    line.innerHTML = `<span class="prompt">mureed@devops:~$</span> <span class="command"></span><span class="cursor"></span>`;
    terminalBody.appendChild(line);

    const commandSpan = line.querySelector('.command');
    const cursor = line.querySelector('.cursor');

    // Type command char by char
    for (let char of command) {
        commandSpan.textContent += char;
        await new Promise(resolve => setTimeout(resolve, delay));
    }

    // Remove cursor from this line
    cursor.remove();
}

async function showOutput(output) {
    const outputDiv = document.createElement('div');
    outputDiv.className = 'output';
    outputDiv.innerHTML = output;
    terminalBody.appendChild(outputDiv);
    await new Promise(resolve => setTimeout(resolve, 500)); // Delay before next command
}

async function runTerminal() {
    while (true) {
        // Clear existing content
        terminalBody.innerHTML = '';

        // Initial delay before starting typing
        await new Promise(resolve => setTimeout(resolve, 1000));

        for (let cmd of commands) {
            await typeCommand(cmd.text);
            await new Promise(resolve => setTimeout(resolve, 300)); // Small pause after typing
            await showOutput(cmd.output);
        }

        // Add final prompt cursor
        const finalLine = document.createElement('div');
        finalLine.className = 'command-line';
        finalLine.innerHTML = `<span class="prompt">mureed@devops:~$</span> <span class="cursor"></span>`;
        terminalBody.appendChild(finalLine);

        // Wait before restarting loop
        await new Promise(resolve => setTimeout(resolve, 5000));
    }
}

// Start terminal automatically when it comes into view
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            runTerminal();
            observer.disconnect(); // Run only once
        }
    });
}, { threshold: 0.5 });

if (terminalBody) {
    observer.observe(terminalBody);
}
