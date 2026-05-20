
/* ========================= */
/* APPLE SAAS UX PREMIUM     */
/* ========================= */

/* HEADER some no scroll e volta */
let lastScroll = 0;
const header = document.querySelector('.topbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > 80) {
        // scroll down → esconde
        header.style.transform = 'translateY(-100%)';
    } else {
        // scroll up → mostra
        header.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
});

/* SMOOTH REVEAL (scroll animation) */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll(
    '.service-card, .portfolio-card, .section h2, .section-text'
).forEach(el => {
    el.classList.add('hidden');
    observer.observe(el);
});


/* ========================= */
/* LIGHTBOX (IMAGENS)       */
/* ========================= */

const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');

document.querySelectorAll('.portfolio-image img').forEach(img => {
    img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
    });
});

lightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
});

/* LIGHT HOVER INTERACTION (premium feel) */
document.querySelectorAll('.portfolio-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.transform = `perspective(1000px)
            rotateX(${(y - rect.height / 2) / 20}deg)
            rotateY(${(x - rect.width / 2) / 20}deg)
            translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});