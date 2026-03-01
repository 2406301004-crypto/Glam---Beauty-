/* ═══════════════════════════════════════════════════════════════
   GLAM BEAUTY — LUXURY MAKEUP BRAND
   JavaScript — Animations, Interactions, Countdown
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ─── NAVBAR SCROLL ───
    const navbar = document.getElementById('navbar');
    if (navbar && !navbar.classList.contains('navbar-solid')) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 60);
        });
    }

    // ─── MOBILE MENU ───
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);

    function toggleMenu() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
        overlay.classList.toggle('visible');
        document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    }

    if (hamburger) {
        hamburger.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', toggleMenu);
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (navLinks.classList.contains('open')) toggleMenu();
            });
        });
    }

    // ─── SCROLL ANIMATIONS ───
    const animElements = document.querySelectorAll('.anim-fade-up');
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -60px 0px' };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 80);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animElements.forEach(el => observer.observe(el));

    // ─── HERO PARTICLES ───
    const particlesContainer = document.getElementById('heroParticles');
    if (particlesContainer) {
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'hero-particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 8 + 's';
            particle.style.animationDuration = (6 + Math.random() * 6) + 's';
            particle.style.width = (1 + Math.random() * 2) + 'px';
            particle.style.height = particle.style.width;
            particlesContainer.appendChild(particle);
        }
    }

    // ─── SMOOTH SCROLL for anchor links ───
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ─── COUNTDOWN TIMER ───
    const cdDays = document.getElementById('cd-days');
    const cdHours = document.getElementById('cd-hours');
    const cdMins = document.getElementById('cd-mins');
    const cdSecs = document.getElementById('cd-secs');

    if (cdDays) {
        // Set countdown to 15 days from now
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + 15);

        function updateCountdown() {
            const now = new Date();
            const diff = targetDate - now;

            if (diff <= 0) {
                cdDays.textContent = '00';
                cdHours.textContent = '00';
                cdMins.textContent = '00';
                cdSecs.textContent = '00';
                return;
            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const mins = Math.floor((diff / (1000 * 60)) % 60);
            const secs = Math.floor((diff / 1000) % 60);

            cdDays.textContent = String(days).padStart(2, '0');
            cdHours.textContent = String(hours).padStart(2, '0');
            cdMins.textContent = String(mins).padStart(2, '0');
            cdSecs.textContent = String(secs).padStart(2, '0');
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // ─── REVIEWS SLIDER ───
    const reviewCards = document.querySelectorAll('.review-card');
    const dots = document.querySelectorAll('.dot');
    let currentReview = 0;

    function showReview(index) {
        reviewCards.forEach(card => {
            card.classList.remove('active');
            card.style.transform = 'translateX(60px)';
            card.style.opacity = '0';
        });
        dots.forEach(dot => dot.classList.remove('active'));

        if (reviewCards[index]) {
            reviewCards[index].classList.add('active');
            reviewCards[index].style.transform = 'translateX(0)';
            reviewCards[index].style.opacity = '1';
        }
        if (dots[index]) dots[index].classList.add('active');
        currentReview = index;
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            showReview(parseInt(dot.dataset.index));
        });
    });

    // Auto-rotate reviews
    if (reviewCards.length > 0) {
        setInterval(() => {
            showReview((currentReview + 1) % reviewCards.length);
        }, 5000);
    }

    // ─── PRODUCT PAGE: THUMBNAIL GALLERY ───
    const thumbs = document.querySelectorAll('.thumb');
    const mainImg = document.getElementById('mainProductImg');

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            thumbs.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            if (mainImg) {
                mainImg.style.opacity = '0';
                setTimeout(() => {
                    mainImg.src = thumb.dataset.img;
                    mainImg.style.opacity = '1';
                }, 200);
            }
        });
    });

    // ─── PRODUCT PAGE: QUANTITY SELECTOR ───
    const qtyMinus = document.getElementById('qtyMinus');
    const qtyPlus = document.getElementById('qtyPlus');
    const qtyNum = document.getElementById('qtyNum');

    if (qtyMinus && qtyPlus && qtyNum) {
        let qty = 1;
        qtyMinus.addEventListener('click', () => {
            if (qty > 1) { qty--; qtyNum.textContent = qty; }
        });
        qtyPlus.addEventListener('click', () => {
            if (qty < 10) { qty++; qtyNum.textContent = qty; }
        });
    }

    // ─── PRODUCT PAGE: SHADE SWATCHES ───
    const swatches = document.querySelectorAll('.swatch');
    swatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            swatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
        });
    });

    // ─── ADD TO CART ANIMATION ───
    const addToCartBtn = document.getElementById('addToCart');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const originalText = addToCartBtn.textContent;
            addToCartBtn.textContent = '✓ Added!';
            addToCartBtn.style.background = 'linear-gradient(135deg, #2ECC71, #27AE60)';
            setTimeout(() => {
                addToCartBtn.textContent = originalText;
                addToCartBtn.style.background = '';
            }, 2000);
        });
    }

    // ─── WISHLIST TOGGLE ───
    const wishlistBtn = document.getElementById('wishlist');
    if (wishlistBtn) {
        let wishlisted = false;
        wishlistBtn.addEventListener('click', () => {
            wishlisted = !wishlisted;
            wishlistBtn.textContent = wishlisted ? '♥' : '♡';
            wishlistBtn.style.color = wishlisted ? '#C0392B' : '';
            wishlistBtn.style.borderColor = wishlisted ? '#C0392B' : '';
        });
    }

    // ─── NEWSLETTER FORM ───
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input');
            const btn = newsletterForm.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = '✓ Subscribed!';
            btn.style.background = 'linear-gradient(135deg, #2ECC71, #27AE60)';
            input.value = '';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
            }, 3000);
        });
    }

    // ─── PARALLAX (subtle) ───
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroSpotlight = document.querySelector('.hero-spotlight');
        if (heroSpotlight) {
            heroSpotlight.style.transform = `translate(-50%, calc(-50% + ${scrolled * 0.15}px))`;
        }
    });

});
