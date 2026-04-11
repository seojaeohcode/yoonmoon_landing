document.addEventListener('DOMContentLoaded', () => {
    // Scroll Animation Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => observer.observe(el));

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth Scroll for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navLinks = document.querySelector('.nav-links');
                const hamburger = document.querySelector('.hamburger');
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    const magazineModal = document.getElementById('magazine-viewer-modal');
    if (magazineModal) {
        const magazineCards = document.querySelectorAll('.magazine-card-item');
        const closeBtn = magazineModal.querySelector('.magazine-viewer-close');
        const iframe = document.getElementById('magazine-viewer-iframe');

        function openMagazineViewer(url, title) {
            iframe.src = url;
            iframe.title = title || '윤문 매거진';
            magazineModal.hidden = false;
            document.body.style.overflow = 'hidden';
        }

        function closeMagazineViewer() {
            magazineModal.hidden = true;
            iframe.removeAttribute('src');
            document.body.style.overflow = '';
        }

        magazineCards.forEach((card) => {
            card.addEventListener('click', () => {
                const url = card.getAttribute('data-flip-url');
                const title = card.getAttribute('data-flip-title');
                if (!url) return;
                openMagazineViewer(url, title);
            });
        });

        closeBtn.addEventListener('click', closeMagazineViewer);

        magazineModal.addEventListener('click', (e) => {
            if (e.target === magazineModal) {
                closeMagazineViewer();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (!magazineModal.hidden && e.key === 'Escape') {
                closeMagazineViewer();
            }
        });
    }
});
