/**
 * Professional Developer Portfolio Core Control Engine
 * Author: Mehebub Islam
 * Architecture: Clean, modular lifecycle loops handling UI & Form Actions.
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Loading Screen Dismissal
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', () => {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 500);
        });
        // Safety timeout trigger if load event fires slowly
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.style.display = 'none', 500);
        }, 2500);
    }

    // 2. Interactive Fluid Particles Canvas Background
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particlesArray = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.speedY = Math.random() * 0.4 - 0.2;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        draw() {
            const isDark = document.body.classList.contains('dark-theme');
            ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.25)' : 'rgba(14, 165, 233, 0.15)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        const count = Math.min(Math.floor(window.innerWidth / 12), 100);
        for (let i = 0; i < count; i++) {
            particlesArray.push(new Particle());
        }
    }
    initParticles();

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particlesArray.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // 3. Dynamic Typing Automation Feature
    const typingText = document.getElementById('typing-text');
    const professions = [
        'Software Engineer',
        'AI/ML Explorer',
        'Systems Developer',
        'Full Stack Designer'
    ];
    let professionIdx = 0;
    let letterIdx = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function handleTypingLifecycle() {
        const currentFullStr = professions[professionIdx];
        if (isDeleting) {
            typingText.textContent = currentFullStr.substring(0, letterIdx - 1);
            letterIdx--;
            typeSpeed = 40;
        } else {
            typingText.textContent = currentFullStr.substring(0, letterIdx + 1);
            letterIdx++;
            typeSpeed = 120;
        }

        if (!isDeleting && letterIdx === currentFullStr.length) {
            typeSpeed = 2000; // Hold full word
            isDeleting = true;
        } else if (isDeleting && letterIdx === 0) {
            isDeleting = false;
            professionIdx = (professionIdx + 1) % professions.length;
            typeSpeed = 400; // Delay before typing next title
        }
        setTimeout(handleTypingLifecycle, typeSpeed);
    }
    if (typingText) setTimeout(handleTypingLifecycle, 1000);

    // 4. Lightweight Dark/Light Mode Theme Toggle Logic
    const themeBtn = document.getElementById('theme-toggle');
    themeBtn.addEventListener('click', () => {
        if (document.body.classList.contains('dark-theme')) {
            document.body.classList.replace('dark-theme', 'light-theme');
            themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            document.body.classList.replace('light-theme', 'dark-theme');
            themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });

    // 5. Mobile Layout Sidebar Navigation Controls
    const hamburger = document.querySelector('.hamburger');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinksContainer.classList.toggle('active');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinksContainer.classList.remove('active');
            }
        });
    });

    // 6. Project Filtration Mechanism
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const targetFilter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (targetFilter === 'all' || category === targetFilter) {
                    card.style.display = 'flex';
                    setTimeout(() => card.style.opacity = '1', 50);
                } else {
                    card.style.opacity = '0';
                    setTimeout(() => card.style.display = 'none', 300);
                }
            });
        });
    });

    // 7. Instant Skill Query Filtering Logic
    const skillSearchInput = document.getElementById('skill-search');
    const skillCards = document.querySelectorAll('.skill-card');

    if (skillSearchInput) {
        skillSearchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            skillCards.forEach(card => {
                const terms = card.getAttribute('data-skill').toLowerCase();
                if (terms.includes(query)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // 8. Robust Form Verification Framework
    const contactForm = document.getElementById('contact-form');
    const successAlert = document.getElementById('form-success-alert');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let formIsValid = true;

            const fields = contactForm.querySelectorAll('input[required], textarea[required]');
            fields.forEach(field => {
                const group = field.parentElement;
                if (!field.value.trim()) {
                    group.classList.add('invalid');
                    formIsValid = false;
                } else if (field.type === 'email' && !validateEmailStr(field.value)) {
                    group.classList.add('invalid');
                    formIsValid = false;
                } else {
                    group.classList.remove('invalid');
                }
            });

            if (formIsValid) {
                successAlert.style.display = 'block';
                contactForm.reset();
                setTimeout(() => successAlert.style.display = 'none', 5000);
            }
        });
    }

    function validateEmailStr(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // 9. Intersection Observer Engine for Counters, Timelines, Progress & Reveals
    const animatedItems = document.querySelectorAll('.scroll-reveal');
    const timelineItems = document.querySelectorAll('.timeline-item');
    const statCounters = document.querySelectorAll('.counter');
    const skillProgressSection = document.getElementById('skills');

    const basicObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.12 });

    animatedItems.forEach(item => basicObserver.observe(item));

    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });

    timelineItems.forEach(item => timelineObserver.observe(item));

    // Stats Dynamic Rolling Counters
    let countersAnimated = false;
    const statsObserver = new IntersectionObserver((entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !countersAnimated) {
            statCounters.forEach(counter => {
                const updateCounter = () => {
                    const target = +counter.getAttribute('data-target');
                    const value = +counter.textContent;
                    const speed = target / 30; // Scale increment
                    if (value < target) {
                        counter.textContent = Math.ceil(value + speed);
                        setTimeout(updateCounter, 40);
                    } else {
                        counter.textContent = target + "+";
                    }
                };
                updateCounter();
            });
            countersAnimated = true;
        }
    }, { threshold: 0.3 });

    const statsSection = document.getElementById('stats');
    if (statsSection) statsObserver.observe(statsSection);

    // Dynamic Skill Bars Trigger
    let skillsAnimated = false;
    const skillsObserver = new IntersectionObserver((entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !skillsAnimated) {
            const bars = document.querySelectorAll('.progress-line span');
            bars.forEach(bar => {
                const widthStyle = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => { bar.style.width = widthStyle; }, 100);
            });
            skillsAnimated = true;
        }
    }, { threshold: 0.15 });

    if (skillProgressSection) skillsObserver.observe(skillProgressSection);

    // 10. Nav Active Link Auto-Highlight Tracking
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const targetLink = document.querySelector(`.nav-links a[href*=${sectionId}]`);

            if (targetLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
                    targetLink.classList.add('active');
                }
            }
        });

        // Toggle back-to-top dynamic display
        const bttBtn = document.getElementById('back-to-top');
        if (window.scrollY > 600) {
            bttBtn.classList.add('visible');
        } else {
            bttBtn.classList.remove('visible');
        }
    });

    // Back to top click event configuration
    document.getElementById('back-to-top').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});