// main.js – Modern JS for HollyFam Hotel Site

// Smooth scroll for anchor links, smooth CTA navigation
document.addEventListener("DOMContentLoaded", function() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const targetID = this.getAttribute('href').slice(1);
            const target = document.getElementById(targetID);
            if(target) {
                e.preventDefault();
                window.scrollTo({ top: target.offsetTop - 67, behavior: 'smooth' });
            }
        });
    });

    // Animated nav shadow on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 70) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Form: Contact form AJAX simulation
    const contactForm = document.getElementById('contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', function(e){
            e.preventDefault();
            document.getElementById('contact-msg').textContent = 'Thank you for contacting us! We will reply soon.';
            contactForm.reset();
        });
    }

    // Booking quick form
    const bookingForm = document.getElementById('booking-quick-form');
    if(bookingForm) {
        bookingForm.addEventListener('submit', function(e){
            e.preventDefault();
            document.getElementById('booking-msg').textContent = 'Room booked. Our team will email you confirmation shortly.';
            bookingForm.reset();
        });
    }
    // VIP form
    const vipForm = document.getElementById('vip-booking-form');
    if(vipForm) {
        vipForm.addEventListener('submit', function(e){
            e.preventDefault();
            document.getElementById('vip-msg').textContent = 'VIP Lounge booked. Our team will follow up for details!';
            vipForm.reset();
        });
    }

    // Restaurant reservation
    const resForm = document.getElementById('restaurant-res-form');
    if(resForm) {
        resForm.addEventListener('submit', function(e){
            e.preventDefault();
            document.getElementById('restaurant-msg').textContent = 'Your table is reserved! See you soon at HollyFam.';
            resForm.reset();
        });
    }

});