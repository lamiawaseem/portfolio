// --- Active Link Synchronization ---
function updateActiveNavState() {
    const currentHash = window.location.hash || '#home';
    const navLinks = document.querySelectorAll('#navbar a');

    navLinks.forEach(link => {
        const targetHash = link.getAttribute('href');

        // Keeps Portfolio highlighted on the project pages
        if (currentHash === targetHash || (targetHash === '#portfolio' && currentHash.startsWith('#project-'))) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// --- Keep the page flush under the header on every screen ---
function updateHeaderHeight() {
    const height = document.querySelector('header').offsetHeight;
    document.documentElement.style.setProperty('--header-height', height + 'px');
}

window.addEventListener('hashchange', updateActiveNavState);
window.addEventListener('load', updateActiveNavState);
window.addEventListener('load', updateHeaderHeight);
window.addEventListener('resize', updateHeaderHeight);
updateHeaderHeight();