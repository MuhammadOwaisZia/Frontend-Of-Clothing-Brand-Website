// ============================================
// Modern Clothing Brand Website JavaScript
// ============================================

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
            });
        });
    }

    // Initialize AOS (Animate On Scroll) if available
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }

    // Contact Form Validation
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            validateForm();
        });

        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(input);
            });

            input.addEventListener('input', function() {
                if (input.classList.contains('error')) {
                    validateField(input);
                }
            });
        });
    }
});

// Form Validation Functions
function validateForm() {
    const form = document.querySelector('.contact-form');
    const nameInput = form.querySelector('input[name="name"]');
    const emailInput = form.querySelector('input[name="email"]');
    const messageInput = form.querySelector('textarea[name="message"]');

    let isValid = true;

    isValid = validateField(nameInput) && isValid;
    isValid = validateField(emailInput) && isValid;
    isValid = validateField(messageInput) && isValid;

    if (isValid) {
        // Show success message
        showSuccessMessage();
        form.reset();
        // Remove all error classes
        form.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error', 'success');
        });
    }
}

function validateField(field) {
    const formGroup = field.closest('.form-group');
    const errorMessage = formGroup.querySelector('.error-message');
    let isValid = true;
    let errorText = '';

    // Remove previous error/success classes
    formGroup.classList.remove('error', 'success');

    // Validate based on field type
    if (field.name === 'name') {
        if (field.value.trim() === '') {
            isValid = false;
            errorText = 'Name is required';
        } else if (field.value.trim().length < 2) {
            isValid = false;
            errorText = 'Name must be at least 2 characters';
        }
    } else if (field.name === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (field.value.trim() === '') {
            isValid = false;
            errorText = 'Email is required';
        } else if (!emailRegex.test(field.value.trim())) {
            isValid = false;
            errorText = 'Please enter a valid email address';
        }
    } else if (field.name === 'message') {
        if (field.value.trim() === '') {
            isValid = false;
            errorText = 'Message is required';
        } else if (field.value.trim().length < 10) {
            isValid = false;
            errorText = 'Message must be at least 10 characters';
        }
    }

    // Apply error or success state
    if (!isValid) {
        formGroup.classList.add('error');
        if (errorMessage) {
            errorMessage.textContent = errorText;
        }
    } else {
        formGroup.classList.add('success');
    }

    return isValid;
}

function showSuccessMessage() {
    const form = document.querySelector('.contact-form');
    const existingMessage = form.querySelector('.success-message');
    
    if (existingMessage) {
        existingMessage.remove();
    }

    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.style.cssText = `
        background-color: #27ae60;
        color: white;
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1.5rem;
        text-align: center;
        animation: fadeInUp 0.5s ease;
    `;
    successDiv.textContent = 'Thank you! Your message has been sent successfully.';

    form.insertBefore(successDiv, form.firstChild);

    // Remove message after 5 seconds
    setTimeout(() => {
        successDiv.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => {
            successDiv.remove();
        }, 500);
    }, 5000);
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

