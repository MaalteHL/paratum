(function() {
    const root = document.getElementById('steps-widget');
    const items = root.querySelectorAll('.step-item');
    const panel = root.querySelector('#step-panel');
    const titleEl = panel.querySelector('.panel-title');
    const textWrap = panel.querySelector('.panel-text');

    function selectItem(btn) {
        // Update step items
        items.forEach(b => {
            b.classList.toggle('is-active', b === btn);
            b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
        });
        
        // Update content with animation
        const title = btn.getAttribute('data-title') || '';
        const body = btn.getAttribute('data-body') || '';
        
        // Fade out content
        titleEl.style.opacity = '0';
        textWrap.style.opacity = '0';
        
        setTimeout(() => {
            titleEl.textContent = title;
            textWrap.innerHTML = '<p class="panel-body"></p>';
            textWrap.querySelector('.panel-body').textContent = body;
            
            // Fade in content
            titleEl.style.opacity = '1';
            textWrap.style.opacity = '1';
        }, 150);
        
        // Add completion effect for previous steps
        const currentIndex = Array.prototype.indexOf.call(items, btn);
        items.forEach((item, index) => {
            if (index < currentIndex) {
                item.classList.add('completed');
            } else {
                item.classList.remove('completed');
            }
        });
    }

    items.forEach(btn => {
        btn.addEventListener('click', () => selectItem(btn));
        btn.addEventListener('keydown', (e) => {
            const idx = Array.prototype.indexOf.call(items, btn);
            if (e.key === 'ArrowDown') { 
                e.preventDefault(); 
                (items[idx + 1] || items[0]).focus(); 
            }
            if (e.key === 'ArrowUp') { 
                e.preventDefault(); 
                (items[idx - 1] || items[items.length - 1]).focus(); 
            }
            if (e.key === 'Enter' || e.key === ' ') { 
                e.preventDefault(); 
                selectItem(btn); 
            }
        });
    });

    // Initialize with the first item selected
    selectItem(items[0]);

    // Add touch support for mobile devices
    let touchStartY = 0;
    let touchEndY = 0;

    items.forEach(btn => {
        btn.addEventListener('touchstart', (e) => {
            touchStartY = e.changedTouches[0].screenY;
        });

        btn.addEventListener('touchend', (e) => {
            touchEndY = e.changedTouches[0].screenY;
            handleSwipe();
        });

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartY - touchEndY;

            if (Math.abs(diff) > swipeThreshold) {
                const idx = Array.prototype.indexOf.call(items, btn);
                if (diff > 0) {
                    // Swipe up - go to next item
                    const nextItem = items[idx + 1] || items[0];
                    nextItem.focus();
                    selectItem(nextItem);
                } else {
                    // Swipe down - go to previous item
                    const prevItem = items[idx - 1] || items[items.length - 1];
                    prevItem.focus();
                    selectItem(prevItem);
                }
            }
        }
    });

    // Add smooth scrolling for mobile
    function smoothScrollToElement(element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
        });
    }

    // Enhanced mobile interaction
    items.forEach(btn => {
        btn.addEventListener('click', () => {
            // Smooth scroll to the panel on mobile
            if (window.innerWidth <= 980) {
                setTimeout(() => {
                    smoothScrollToElement(panel);
                }, 100);
            }
        });
    });

    // Handle window resize for responsive behavior
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            // Recalculate sticky positioning if needed
            if (window.innerWidth > 980) {
                panel.style.position = 'sticky';
                panel.style.top = 'var(--sticky-top)';
            } else {
                panel.style.position = 'relative';
                panel.style.top = 'auto';
            }
        }, 250);
    });

    // Initialize responsive behavior
    if (window.innerWidth <= 980) {
        panel.style.position = 'relative';
        panel.style.top = 'auto';
    }
})();
