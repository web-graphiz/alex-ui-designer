/**
 * Portfolio Grid Filtering
 */
function initPortfolioFilters() {
    const filterTabs = document.querySelectorAll('.portfolio-tab');
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    if (filterTabs.length > 0 && portfolioCards.length > 0) {
        filterTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Set active state on tab
                filterTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                const filterValue = tab.getAttribute('data-filter');

                portfolioCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    // Add scale/fade effect
                    card.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
                    
                    if (filterValue === 'all' || category === filterValue) {
                        card.classList.remove('filtered-out');
                        // Force a small timeout to let display take effect before opacity animates
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.9)';
                        // Delay display: none until opacity animation completes
                        setTimeout(() => {
                            card.classList.add('filtered-out');
                        }, 400);
                    }
                });
            });
        });
    }
}
