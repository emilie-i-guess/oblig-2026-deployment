/**
 * Portfolio JavaScript
 * You are allowed to include some JavaScript for small task like to handle navigation between projects, detail views, and interactive elements.
 */

// Fade in effect on main content
const appearOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('appear');
            appearOnScroll.unobserve(entry.target);
        }
    });
}, appearOptions);

const faders = document.querySelectorAll('.fade-in');
faders.forEach(fader => {
    appearOnScroll.observe(fader);
});


// Project section
function toggleProject(element) {
    // Finding out if this project is already been opened
    const isOpen = element.classList.contains('active');

    // Close all other projects before opening new ones
    document.querySelectorAll('.project-card').forEach(card => {
        card.classList.remove('active');
    });

    if (!isOpen) {
        element.classList.add('active');
    }
}

// Hindering "OPEN PROJECT" link from triggering close function when clicked
document.querySelectorAll('.project-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.stopPropagation();
    });
});


// Mobile nav dropdown
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close the dropdown when a nav link is tapped
document.querySelectorAll('#top-nav a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    });
});