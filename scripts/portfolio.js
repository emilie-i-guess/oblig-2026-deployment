/**
 * Portfolio JavaScript
 * You are allowed to include some JavaScript for small task like to handle navigation between projects, detail views, and interactive elements.
 */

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