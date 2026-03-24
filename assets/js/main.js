/* =====================================================
   AP World — main.js
   GSAP (hero + navbar) + AOS (scroll sections)
   ===================================================== */

// ─── AOS INIT ────────────────────────────────────────
AOS.init({
    duration: 750,
    easing: 'ease-out-cubic',
    once: true,
    offset: 80,
    mirror: false
});

// ─── GSAP REGISTER PLUGIN ────────────────────────────
gsap.registerPlugin(ScrollTrigger);

// ─── GSAP: HERO ENTRANCE ─────────────────────────────
const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

heroTl
    .from('.hero-badge', { y: 30, opacity: 0, duration: 0.6 })
    .from('.hero-title', { y: 50, opacity: 0, duration: 0.8 }, '-=0.3')
    .from('.hero-desc', { y: 30, opacity: 0, duration: 0.7 }, '-=0.5')
    .from('.hero-actions', { y: 30, opacity: 0, duration: 0.6 }, '-=0.4')
    .from('.stat-item', { y: 20, opacity: 0, duration: 0.5, stagger: 0.12 }, '-=0.3')
    .from('.hero-right', { x: 60, opacity: 0, duration: 0.9, ease: 'power2.out' }, '-=0.8');

// ─── GSAP: HERO FLOAT BADGE PULSE ────────────────────
gsap.to('.hero-float-badge', {
    y: -8,
    duration: 1.8,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

// ─── GSAP: HERO LOGO GLOW PULSE ──────────────────────
gsap.to('.hero-logo-big', {
    boxShadow: '0 0 80px rgba(232,25,44,0.5), 0 0 160px rgba(27,58,107,0.35)',
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

// ─── GSAP: NAVBAR SCROLL ─────────────────────────────
const navbar = document.getElementById('navbar');

ScrollTrigger.create({
    start: 'top -60',
    onEnter: () => navbar.classList.add('scrolled'),
    onLeaveBack: () => navbar.classList.remove('scrolled')
});

// ─── GSAP: SECTION TITLE UNDERLINE WIPE ──────────────
gsap.utils.toArray('.section-title::after').forEach(() => { });

// Animate the pseudo-element width via a CSS var trick using ScrollTrigger
document.querySelectorAll('.section-title').forEach(el => {
    gsap.fromTo(el, { '--line-width': '0px' }, {
        '--line-width': '60px',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        duration: 0.8,
        ease: 'power2.out'
    });
});

// ─── GSAP: COUNTER SECTION ───────────────────────────
document.querySelectorAll('.counter-number[data-target]').forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    const suffix = el.querySelector('span') ? el.querySelector('span').outerHTML : '';
    const obj = { val: 0 };

    ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
            gsap.to(obj, {
                val: target,
                duration: 2,
                ease: 'power1.out',
                onUpdate: () => {
                    el.innerHTML = Math.round(obj.val) + suffix;
                }
            });
        }
    });
});

// ─── GSAP: TICKER BAR SLIDE IN ───────────────────────
gsap.from('.ticker-bar', {
    y: -40,
    opacity: 0,
    duration: 0.6,
    delay: 1.2,
    ease: 'power2.out'
});

// ─── MOBILE NAV TOGGLE ───────────────────────────────
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('active', isOpen);

    if (isOpen) {
        gsap.from('#navMenu li', {
            x: 30,
            opacity: 0,
            duration: 0.35,
            stagger: 0.06,
            ease: 'power2.out'
        });
    }
});

document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('open');
    }
});

// Mobile dropdown toggle
document.querySelectorAll('.has-dropdown .nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        if (window.innerWidth <= 992) {
            e.preventDefault();
            this.closest('.has-dropdown').classList.toggle('open');
        }
    });
});

// ─── ACTIVE NAV LINK ON SCROLL ───────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 130) current = s.id;
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}, { passive: true });

// ─── GSAP: SMOOTH HOVER ON PRODUCT CARDS ─────────────
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, { y: -8, duration: 0.3, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', () => {
        gsap.to(card, { y: 0, duration: 0.3, ease: 'power2.out' });
    });
});

// ─── GSAP: SMOOTH HOVER ON FEATURE CARDS ─────────────
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, { y: -8, duration: 0.3, ease: 'power2.out' });
        gsap.to(card.querySelector('.feature-icon'), { scale: 1.12, rotation: 5, duration: 0.3 });
    });
    card.addEventListener('mouseleave', () => {
        gsap.to(card, { y: 0, duration: 0.3, ease: 'power2.out' });
        gsap.to(card.querySelector('.feature-icon'), { scale: 1, rotation: 0, duration: 0.3 });
    });
});

// ─── GSAP: CTA BUTTON PULSE ──────────────────────────
document.querySelectorAll('.cta-section .btn').forEach((btn, i) => {
    gsap.to(btn, {
        scale: 1.03,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.4
    });
});
