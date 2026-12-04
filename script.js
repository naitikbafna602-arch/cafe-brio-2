// Cafe Brio - script.js

// ----- 1. Mobile menu toggle -----
const menuButton = document.getElementById('menu-button');
const navLinks = document.getElementById('nav-links');

menuButton.addEventListener('click', function () {
    // Adds the class "open" if it is missing, removes it if it is there
    navLinks.classList.toggle('open');
});

// ----- 2. Contact form message (only runs on the contact page) -----
// The browser itself checks required, minlength and maxlength before submitting
const contactForm = document.getElementById('contact-form');

if (contactForm !== null) {
    const formMessage = document.getElementById('form-message');

    contactForm.addEventListener('submit', function () {
        formMessage.textContent = 'Thank you! Your inquiry has been sent.';
    });
}
