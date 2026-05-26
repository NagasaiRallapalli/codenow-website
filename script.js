const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .lang-card, .webtech-card, .advanced-card, .about-item, .stat').forEach(el => {
    el.classList.add('fade-up');
    observer.observe(el);
})
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 15, 13, 0.98)';
    } else {
        navbar.style.background = 'rgba(10, 15, 13, 0.9)';
    }
})
const hamburger = document.querySelector('.nav-hamburger');
const navLinks = document.querySelector('.nav-links');
let menuOpen = false;

hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    if (menuOpen) {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'fixed';
        navLinks.style.top = '72px';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'rgba(10,15,13,0.98)';
        navLinks.style.padding = '20px 5%';
        navLinks.style.gap = '20px';
        navLinks.style.borderBottom = '1px solid rgba(0,200,83,0.2)';
        navLinks.style.zIndex = '999';
    } else {
        navLinks.style.display = 'none';
    }
})
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 600) {
            menuOpen = false;
            navLinks.style.display = 'none';
        }
    })
})
window.addEventListener('resize', () => {
    if (window.innerWidth > 600) {
        menuOpen = false;
        navLinks.removeAttribute('style')
    }
});