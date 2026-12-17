// Ignore tiny changes of direction from touch inertia and elastic overscroll.
function setupMasthead() {
    const nav = document.querySelector('.masthead');
    let lastY = 0;
    let queued = false;

    function update() {
        queued = false;
        const end = document.documentElement.scrollHeight - innerHeight;
        const y = Math.max(0, Math.min(scrollY, end));
        const delta = y - lastY;
        if (y > 16 && Math.abs(delta) < 10) return;
        lastY = y;
        nav.classList.toggle('is-scrolled', y > 16);
        nav.classList.toggle('is-hidden', y > 16 && delta > 0 && !document.querySelector('dialog[open]'));
    }

    nav.addEventListener('focusin', () => nav.classList.remove('is-hidden'));
    document.addEventListener('scroll', () => {
        if (queued) return;
        queued = true;
        requestAnimationFrame(update);
    }, { passive: true });
    update();
}

export function initAnimations() {
    setupMasthead();
    const hero = document.getElementById('hero');
    const shortcuts = document.querySelectorAll('.bakery-shortcut');
    const visibility = new IntersectionObserver(([entry]) => {
        shortcuts.forEach(link => link.classList.toggle('is-visible', !entry.isIntersecting));
    }, { rootMargin: '-32px 0px 0px' });
    visibility.observe(hero);

    // Stagger only cards arriving together, so a single swipe never waits.
    const reveal = new IntersectionObserver(entries => {
        let delay = 0;
        for (const entry of entries) {
            const element = entry.target;
            if (entry.isIntersecting && entry.intersectionRatio >= .06) {
                if (element.classList.contains('cake-card')) {
                    element.style.setProperty('--arrival', delay + 'ms');
                    delay += 90;
                }
                element.classList.add('in-view');
            } else if (entry.boundingClientRect.top >= innerHeight && !element.getAnimations().length) {
                // Ignore movement from the entrance itself. Re-arm only below the viewport.
                element.classList.remove('in-view');
            }
        }
    }, { threshold: [0, .06] });
    // Observe the content itself, since a section can have a full screen of
    // photography or generous margins above its text on smaller displays.
    const targets = [
        '.collection-head', '.cake-card', '.craft-photo', '.craft-story > *',
        '.review-stars', '#review-quotes', '.review-pager',
        '.bakery-contact > div', '.bakery-footer',
    ];
    document.querySelectorAll(targets.join(',')).forEach(element => reveal.observe(element));
}
