// Fade-in on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });

document.querySelectorAll('section > .container').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Active nav link
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const y = window.scrollY + 100;
    sections.forEach(s => {
        const link = document.querySelector(`.nav-links a[href="#${s.id}"]`);
        if (!link) return;
        if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
            link.style.color = '#e4e4e7';
        } else {
            link.style.color = '';
        }
    });
});
