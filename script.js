
const navLinks = document.querySelectorAll('.nav-link');

const sections = document.querySelectorAll('.page-section');

const menuToggle = document.getElementById('menuToggle');

const mainNav = document.getElementById('mainNav');

// Function to display the selected page
function showSection(sectionId) {

    const targetId = sectionId || 'home';

    const target = document.getElementById(targetId);

    if (!target || !target.classList.contains('page-section')) {
        return;
    }

    // Hide all sections except the selected one
    sections.forEach(section => {

        section.classList.toggle(
            'active-page',
            section === target
        );

    });

    // Highlight the active navigation link
    navLinks.forEach(link => {

        const active =
            link.getAttribute('href') === `#${targetId}`;

        link.classList.toggle('active', active);

        if (active) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }

    });

    // Close mobile navigation
    mainNav.classList.remove('open');

    menuToggle.setAttribute('aria-expanded', 'false');

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

}

// Navigation click events
navLinks.forEach(link => {

    link.addEventListener('click', event => {

        event.preventDefault();

        const id = link.getAttribute('href').slice(1);

        history.pushState(null, '', `#${id}`);

        showSection(id);

    });

});

// Mobile menu button
menuToggle.addEventListener('click', () => {

    const open = mainNav.classList.toggle('open');

    menuToggle.setAttribute(
        'aria-expanded',
        String(open)
    );

});

// Browser back and forward buttons
window.addEventListener('popstate', () => {

    showSection(location.hash.slice(1) || 'home');

});

// Automatically update copyright year
document.getElementById('year').textContent =
    new Date().getFullYear();

// Display the correct page when website opens
showSection(location.hash.slice(1) || 'home');
