/* ===============================================
   COUPLE WEBSITE - JAVASCRIPT
   =============================================== */

/* ===============================================
   PRELOADER
   =============================================== */
(function () {
    const preloader = document.getElementById('preloader');
    const fill = document.getElementById('preloaderFill');
    if (!preloader || !fill) return;

    let progress = 0;
    const interval = setInterval(() => {
        // fast at first, slow near end for premium feel
        const step = progress < 70 ? 3 : progress < 90 ? 1 : 0.4;
        progress = Math.min(progress + step, 95);
        fill.style.width = progress + '%';
    }, 40);

    window.addEventListener('load', () => {
        clearInterval(interval);
        fill.style.width = '100%';
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 500);
    });

    // Fallback: hide after 4s no matter what
    setTimeout(() => {
        clearInterval(interval);
        fill.style.width = '100%';
        preloader.classList.add('hidden');
    }, 4000);
})();

/* ===============================================
   FLOATING PARTICLES (canvas)
   =============================================== */
(function () {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Particle symbols
    const symbols = ['❤', '💕', '✨', '🌸', '💖', '⭐'];

    function randomBetween(a, b) { return a + Math.random() * (b - a); }

    class Particle {
        constructor() { this.reset(true); }

        reset(initial) {
            this.x = randomBetween(0, canvas.width);
            this.y = initial ? randomBetween(-100, canvas.height) : randomBetween(-60, -10);
            this.size = randomBetween(10, 22);
            this.speed = randomBetween(0.4, 1.2);
            this.drift = randomBetween(-0.4, 0.4);
            this.alpha = randomBetween(0.25, 0.55);
            this.rot = randomBetween(0, Math.PI * 2);
            this.rotSpeed = randomBetween(-0.015, 0.015);
            this.symbol = symbols[Math.floor(Math.random() * symbols.length)];
        }

        update() {
            this.y += this.speed;
            this.x += this.drift;
            this.rot += this.rotSpeed;
            if (this.y > canvas.height + 40) this.reset(false);
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.font = `${this.size}px serif`;
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rot);
            ctx.fillText(this.symbol, -this.size / 2, this.size / 2);
            ctx.restore();
        }
    }

    const PARTICLE_COUNT = 35;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        requestAnimationFrame(animate);
    }
    animate();
})();

document.addEventListener('DOMContentLoaded', function () {

    // ===============================================
    // LOVE COUNTER
    // ===============================================
    const startDate = new Date('2025-01-27T00:00:00'); // Tanggal mulai berpacaran

    function updateCounter() {
        const now = new Date();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    }

    updateCounter();
    setInterval(updateCounter, 1000);

    // ===============================================
    // NAVBAR SCROLL EFFECT
    // ===============================================
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ===============================================
    // MOBILE NAVIGATION
    // ===============================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    navToggle.addEventListener('click', function () {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function () {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // ===============================================
    // ACTIVE NAV LINK ON SCROLL
    // ===============================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function setActiveNav() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 200;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', setActiveNav);

    // ===============================================
    // SMOOTH SCROLL
    // ===============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===============================================
    // STACKED CARD GALLERY DECK
    // ===============================================
    (function () {
        const sourceItems = Array.from(document.querySelectorAll('.gallery-source .gallery-item'));
        const deck = document.getElementById('cardDeck');
        const deckPrev = document.getElementById('deckPrev');
        const deckNext = document.getElementById('deckNext');
        const deckCurrentEl = document.getElementById('deckCurrent');
        const deckTotalEl = document.getElementById('deckTotal');
        const filterBtns = document.querySelectorAll('.filter-btn');

        if (!deck || sourceItems.length === 0) return;

        let cards = [];
        let index = 0;
        let busy = false;

        function makeCard(src) {
            const img = src.querySelector('img');
            const label = src.dataset.label || '';
            const icon = src.dataset.icon || 'fas fa-heart';
            const card = document.createElement('div');
            card.className = 'gallery-card';
            const ci = document.createElement('img');
            ci.src = img.src; ci.alt = img.alt;
            card.appendChild(ci);
            const lbl = document.createElement('div');
            lbl.className = 'card-label';
            lbl.innerHTML = `<i class="${icon}"></i> ${label}`;
            card.appendChild(lbl);
            return card;
        }

        // Per-slot starting transforms (where each card WAS before rising)
        const SLOT_TRANSFORM = [
            'translateY(0px) translateX(0px) rotate(0deg) scale(1)',
            'translateY(10px) translateX(-8px) rotate(-3deg) scale(0.97)',
            'translateY(18px) translateX(10px) rotate(4deg) scale(0.94)',
            'translateY(24px) translateX(-5px) rotate(-2deg) scale(0.91)',
        ];
        const SLOT_FILTER = [
            'brightness(1)',
            'brightness(0.93)',
            'brightness(0.86)',
            'brightness(0.80)',
        ];

        function renderDeck(animate) {
            deck.innerHTML = '';
            if (cards.length === 0) return;
            const visible = Math.min(4, cards.length);

            for (let slot = visible - 1; slot >= 0; slot--) {
                const card = makeCard(cards[(index + slot) % cards.length]);
                if (slot === 0) card.classList.add('is-top');

                if (animate) {
                    // Paint card at its PREVIOUS slot position (slot+1), with no transition
                    const prevSlot = Math.min(slot + 1, 3);
                    card.style.transform = SLOT_TRANSFORM[prevSlot];
                    card.style.filter = SLOT_FILTER[prevSlot];
                    card.style.opacity = slot === visible - 1 ? '0' : '1'; // new bottom card fades in
                    card.style.transition = 'none';
                }

                deck.appendChild(card);
            }

            if (animate) {
                // Double rAF: first frame paints at old positions, second frame removes
                // inline overrides so CSS transitions carry each card to its new position
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        deck.querySelectorAll('.gallery-card').forEach(card => {
                            card.style.transition = '';
                            card.style.transform = '';
                            card.style.filter = '';
                            card.style.opacity = '';
                        });
                    });
                });
            }

            updateCounter();
            bindTopCard();
        }

        function updateCounter() {
            if (deckCurrentEl) deckCurrentEl.textContent = index + 1;
            if (deckTotalEl) deckTotalEl.textContent = cards.length;
        }

        function bindTopCard() {
            const top = deck.querySelector('.gallery-card.is-top');
            if (!top) return;
            top.addEventListener('click', () => advance('right'));
            let startX = 0;
            top.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
            top.addEventListener('touchend', e => {
                const dx = e.changedTouches[0].clientX - startX;
                if (Math.abs(dx) > 50) advance(dx > 0 ? 'right' : 'left');
            }, { passive: true });
        }

        function advance(dir) {
            if (busy || cards.length === 0) return;
            busy = true;
            const top = deck.querySelector('.gallery-card.is-top');
            if (top) { top.classList.remove('is-top'); top.classList.add(dir === 'right' ? 'throw-right' : 'throw-left'); }
            index = dir === 'right' ? (index + 1) % cards.length : (index - 1 + cards.length) % cards.length;
            setTimeout(() => { renderDeck(true); busy = false; }, 420);
        }

        function applyFilter(filter) {
            cards = filter === 'all' ? sourceItems.slice() : sourceItems.filter(el => el.classList.contains(filter));
            index = 0;
            renderDeck();
        }

        filterBtns.forEach(btn => {
            btn.addEventListener('click', function () {
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                applyFilter(this.dataset.filter || 'all');
            });
        });

        if (deckNext) deckNext.addEventListener('click', () => advance('right'));
        if (deckPrev) deckPrev.addEventListener('click', () => advance('left'));
        applyFilter('all');
    })();

    // ===============================================
    // LIGHTBOX
    // ===============================================
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = lightbox ? lightbox.querySelector('.lightbox-image') : null;
    const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;
    const galleryItems = document.querySelectorAll('.gallery-source .gallery-item');


    galleryItems.forEach(item => {
        item.addEventListener('click', function () {
            const imgSrc = this.querySelector('img').src;
            if (lightboxImage) lightboxImage.src = imgSrc;
            if (lightbox) lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', function () {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    if (lightbox) lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Close lightbox with Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && lightbox && lightbox.classList.contains('active')) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // ===============================================
    // PREMIUM MUSIC PLAYER
    // ===============================================
    const bgMusic = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicBtn');
    const mpPlayIcon = document.getElementById('mpPlayIcon');
    const mpMute = document.getElementById('mpMute');
    const mpVolIcon = document.getElementById('mpVolIcon');
    const mpFill = document.getElementById('mpFill');
    const mpThumb = document.getElementById('mpThumb');
    const mpCurrent = document.getElementById('mpCurrent');
    const mpDuration = document.getElementById('mpDuration');
    const mpProgressWrap = document.getElementById('mpProgressWrap');
    const mpToggle = document.getElementById('mpToggle');
    const mpChevron = document.getElementById('mpChevron');
    const albumInner = document.querySelector('.mp-album-inner');
    const musicPlayer = document.getElementById('musicPlayer');

    let isPlaying = false;

    function formatTime(s) {
        if (isNaN(s)) return '0:00';
        const m = Math.floor(s / 60);
        const sec = Math.floor(s % 60).toString().padStart(2, '0');
        return `${m}:${sec}`;
    }

    // Play / Pause
    if (musicBtn) {
        musicBtn.addEventListener('click', function () {
            if (isPlaying) {
                bgMusic.pause();
                mpPlayIcon.className = 'fas fa-play';
                albumInner && albumInner.classList.remove('spinning');
            } else {
                bgMusic.play().catch(err => console.log('Music error:', err));
                mpPlayIcon.className = 'fas fa-pause';
                albumInner && albumInner.classList.add('spinning');
            }
            isPlaying = !isPlaying;
        });
    }

    // Mute
    if (mpMute) {
        mpMute.addEventListener('click', function () {
            bgMusic.muted = !bgMusic.muted;
            mpVolIcon.className = bgMusic.muted ? 'fas fa-volume-mute' : 'fas fa-volume-up';
        });
    }

    // Progress update
    if (bgMusic) {
        bgMusic.addEventListener('timeupdate', function () {
            if (!bgMusic.duration) return;
            const pct = (bgMusic.currentTime / bgMusic.duration) * 100;
            if (mpFill) mpFill.style.width = pct + '%';
            if (mpThumb) mpThumb.style.left = pct + '%';
            if (mpCurrent) mpCurrent.textContent = formatTime(bgMusic.currentTime);
        });

        bgMusic.addEventListener('loadedmetadata', function () {
            if (mpDuration) mpDuration.textContent = formatTime(bgMusic.duration);
        });
    }

    // Seek on click
    if (mpProgressWrap && bgMusic) {
        mpProgressWrap.addEventListener('click', function (e) {
            const rect = mpProgressWrap.getBoundingClientRect();
            const pct = (e.clientX - rect.left) / rect.width;
            bgMusic.currentTime = pct * bgMusic.duration;
        });
    }

    // Collapse / expand toggle
    if (mpToggle && musicPlayer) {
        mpToggle.addEventListener('click', function (e) {
            e.stopPropagation();
            const collapsed = musicPlayer.classList.toggle('collapsed');
            if (!collapsed) {
                // Just expanded — switch chevron back
                mpChevron && (mpChevron.className = 'fas fa-chevron-up');
            }
        });

        // Clicking the whole player when collapsed expands it
        musicPlayer.addEventListener('click', function (e) {
            if (musicPlayer.classList.contains('collapsed')) {
                musicPlayer.classList.remove('collapsed');
            }
        });
    }

    // ===============================================
    // SCROLL ANIMATIONS (Simple AOS Alternative)
    // ===============================================
    const animatedElements = document.querySelectorAll('[data-aos]');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-aos-delay') || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // ===============================================
    // TYPING EFFECT FOR HERO (Optional)
    // ===============================================
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.textContent = '';

        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // ===============================================
    // PARALLAX EFFECT FOR HERO
    // ===============================================
    window.addEventListener('scroll', function () {
        const hero = document.querySelector('.hero');
        const scrolled = window.pageYOffset;

        if (scrolled < window.innerHeight) {
            hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
        }
    });

    // PARALLAX EFFECT FOR HERO DECORATIONS
    window.addEventListener('scroll', function () {
        const parallaxEls = document.querySelectorAll('[data-parallax]');
        const scrollY = window.scrollY;
        parallaxEls.forEach(el => {
            const speed = parseFloat(el.getAttribute('data-parallax-speed')) || 1;
            el.style.transform = `translateY(${scrollY * speed * 0.08}px)`;
        });
    });

    // ===============================================
    // HEART CURSOR TRAIL (Optional Fun Effect)
    // ===============================================
    let lastX = 0;
    let lastY = 0;
    let heartInterval;

    document.addEventListener('mousemove', function (e) {
        // Only create hearts on significant movement
        if (Math.abs(e.clientX - lastX) > 50 || Math.abs(e.clientY - lastY) > 50) {
            createHeart(e.clientX, e.clientY);
            lastX = e.clientX;
            lastY = e.clientY;
        }
    });

    function createHeart(x, y) {
        const heart = document.createElement('span');
        heart.innerHTML = '❤️';
        heart.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            font-size: 1rem;
            pointer-events: none;
            z-index: 9999;
            animation: heartFade 1s ease-out forwards;
        `;

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1000);
    }

    // Add animation for heart cursor
    const style = document.createElement('style');
    style.textContent = `
        @keyframes heartFade {
            0% {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
            100% {
                opacity: 0;
                transform: scale(0.5) translateY(-50px);
            }
        }
    `;
    document.head.appendChild(style);

    // ===============================================
    // 3D TILT EFFECTS
    // ===============================================
    function applyTilt(el, e, intensity) {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rotateX = ((y - cy) / cy) * -intensity;
        const rotateY = ((x - cx) / cx) * intensity;
        el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03,1.03,1.03)`;
        el.style.boxShadow = `${-rotateY * 2}px ${rotateX * 2}px 40px rgba(232,89,79,0.18)`;
    }

    function resetTilt(el) {
        el.style.transform = '';
        el.style.boxShadow = '';
    }

    // 1) Hero Photo 3D tilt
    const heroWrapper = document.querySelector('.hero-photo-wrapper');
    const heroPhoto = heroWrapper ? heroWrapper.querySelector('.hero-photo') : null;
    if (heroWrapper && heroPhoto) {
        heroWrapper.addEventListener('mousemove', e => applyTilt(heroPhoto, e, 12));
        heroWrapper.addEventListener('mouseleave', () => resetTilt(heroPhoto));
    }

    // 2) About Cards 3D tilt
    document.querySelectorAll('.about-card').forEach(card => {
        card.addEventListener('mousemove', e => applyTilt(card, e, 10));
        card.addEventListener('mouseleave', () => resetTilt(card));
    });


    // ===============================================
    // PRELOADER (Optional)
    // ===============================================
    window.addEventListener('load', function () {
        document.body.classList.add('loaded');
    });

    // ===============================================
    // CONSOLE LOVE MESSAGE
    // ===============================================
    console.log('%c❤️ Made with Love ❤️', 'color: #e91e63; font-size: 24px; font-weight: bold;');
    console.log('%cOur Love Story Website', 'color: #9c27b0; font-size: 16px;');

});

// ===============================================
// UTILITY FUNCTIONS
// ===============================================

// Debounce function for scroll events
function debounce(func, wait = 20, immediate = true) {
    let timeout;
    return function () {
        const context = this, args = arguments;
        const later = function () {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Format number with leading zeros
function padZero(num, places = 2) {
    return String(num).padStart(places, '0');
}
