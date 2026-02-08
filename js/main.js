document.addEventListener('DOMContentLoaded', () => {
    // Navbar Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // Active Link Highlight
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // Form Validation (Contact Page)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple Validation
            const name = document.getElementById('studentName').value;
            const phone = document.getElementById('phoneNumber').value;

            if (name.trim() === '') {
                alert('Please enter student name.');
                return;
            }

            if (phone.length < 10) {
                alert('Please enter a valid phone number.');
                return;
            }

            // Success (Simulation)
            alert('Thank you, ' + name + '! We have received your inquiry. Our team will contact you shortly.');
            contactForm.reset();
        });
    }
});
