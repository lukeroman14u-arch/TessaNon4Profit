// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Volunteer Form Handler
const volunteerForm = document.getElementById('volunteerForm');
if (volunteerForm) {
    volunteerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            fullName: document.getElementById('vname').value,
            email: document.getElementById('vemail').value,
            phone: document.getElementById('vphone').value,
            interest: document.getElementById('vinterest').value,
            availability: document.getElementById('vavailability').value,
            message: document.getElementById('vexperience').value
        };

        console.log('Volunteer Application:', formData);
        
        // Show success message
        showMessage('volunteerMessage', 'Thank you for your interest! We will review your application and contact you soon.', 'success');
        
        // Reset form
        volunteerForm.reset();
    });
}

// Donation Form Handler
const donationForm = document.getElementById('donationForm');
if (donationForm) {
    // Handle donation amount buttons
    document.querySelectorAll('.donation-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const amount = this.dataset.amount;
            document.getElementById('donationAmount').value = amount;
            
            // Update active button
            document.querySelectorAll('.donation-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    donationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            amount: document.getElementById('donationAmount').value,
            name: document.getElementById('donorName').value,
            email: document.getElementById('donorEmail').value,
            phone: document.getElementById('donorPhone').value,
            recurring: document.getElementById('recurring').checked,
            message: document.getElementById('donationMessage').value
        };

        console.log('Donation:', formData);
        
        // Show success message
        showMessage('donationMessage', 
            `Thank you for your generous donation of $${formData.amount}! A receipt has been sent to your email.`, 
            'success');
        
        // Reset form
        donationForm.reset();
        document.querySelectorAll('.donation-btn').forEach(b => b.classList.remove('active'));
    });
}

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('cname').value,
            email: document.getElementById('cemail').value,
            phone: document.getElementById('cphone').value,
            subject: document.getElementById('csubject').value,
            message: document.getElementById('cmessage').value
        };

        console.log('Contact Form:', formData);
        
        // Show success message
        showMessage('contactMessage', 'Thank you for reaching out! We will get back to you as soon as possible.', 'success');
        
        // Reset form
        contactForm.reset();
    });
}

// Helper function to show messages
function showMessage(elementId, message, type) {
    const messageElement = document.getElementById(elementId);
    if (messageElement) {
        messageElement.textContent = message;
        messageElement.className = `form-message ${type}`;
        
        // Auto-hide message after 5 seconds
        setTimeout(() => {
            messageElement.className = '';
        }, 5000);
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Set active navigation link based on current page
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    document.querySelectorAll('.nav-menu a').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// Add scroll effect to navbar
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

if (navbar) {
    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop) {
            // Scrolling down
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.15)';
        } else {
            // Scrolling up
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
}

// Form validation helper
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Add input validation on form fields
document.querySelectorAll('input[type="email"]').forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value && !validateEmail(this.value)) {
            this.style.borderColor = '#e74c3c';
        } else {
            this.style.borderColor = '#ddd';
        }
    });
});
