/**
 * Scroll effects: Smooth scroll, Active section Spy, and Reveal animations
 */
function initScrollEffects() {
    const header = document.getElementById('main-header');
    const navLinks = document.querySelectorAll('.nav-link');
    const allLinks = document.querySelectorAll('a[href^="#"]');
    const sections = document.querySelectorAll('section.section');
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    // 1. Smooth anchor scrolling with offset
    allLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                
                // Get header height for offset
                let headerHeight = 80;
                if (header) {
                    headerHeight = header.classList.contains('scrolled') ? 64 : 80;
                }
                
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Scroll Section Active Link Highlight (Intersection Observer)
    if (sections.length > 0 && navLinks.length > 0) {
        const activeSectionCallback = (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        } else {
                            link.classList.remove('active');
                        }
                    });
                }
            });
        };

        const sectionObserver = new IntersectionObserver(activeSectionCallback, {
            root: null,
            rootMargin: '-50% 0px -50% 0px',
            threshold: 0
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }

    // 3. Reveal on scroll (Intersection Observer)
    if (revealElements.length > 0) {
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        };

        const revealObserver = new IntersectionObserver(revealCallback, {
            root: null,
            rootMargin: '0px 0px -10% 0px',
            threshold: 0.15
        });

        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
    }
}
