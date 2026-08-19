/**
 * Modern Carpentry Website - JavaScript
 * Handles interactivity, animations, form validation, and smooth scrolling
 */

// ============================================
// NAVIGATION MENU TOGGLE
// ============================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
const navLinks = navMenu.querySelectorAll('a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ============================================
// SMOOTH SCROLL NAVIGATION
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ============================================
// SCROLL TO TOP BUTTON
// ============================================

const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('active');
    } else {
        scrollToTopBtn.classList.remove('active');
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ============================================
// FAQ TOGGLE FUNCTION
// ============================================

function toggleFAQ(element) {
    const faqItem = element.closest('.faq-item');
    
    // Close all other FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('active');
        }
    });
    
    // Toggle current FAQ item
    faqItem.classList.toggle('active');
}

// ============================================
// LIGHTBOX GALLERY (Removed - Gallery section replaced with Governorates)
// ============================================
// Legacy lightbox code removed as the gallery section has been replaced
// with the governorates section. If you need to restore this functionality,
// the gallery HTML and lightbox elements will need to be re-added.

// ============================================
// FORM VALIDATION & SUBMISSION
// ============================================

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

// Validate phone number (Kuwait format)
function isValidPhone(phone) {
    const phoneRegex = /^(\+?965)?[569]\d{7}$/;
    return phoneRegex.test(phone.replace(/[\s\-]/g, ''));
}

// Validate name
function isValidName(name) {
    return name.trim().length >= 3;
}

// Validate message
function isValidMessage(message) {
    return message.trim().length >= 10;
}

// Clear error messages
function clearErrors() {
    document.querySelectorAll('.error-message').forEach(error => {
        error.textContent = '';
    });
    formMessage.className = 'form-message';
    formMessage.textContent = '';
}

// Show error message
function showError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + 'Error');
    if (errorElement) {
        errorElement.textContent = message;
    }
}

// Handle form submission
function handleFormSubmit(event) {
    event.preventDefault();
    clearErrors();

    const name = document.getElementById('name').value;
    // const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value;

    let isValid = true;

    // Validate all fields
    if (!isValidName(name)) {
        showError('name', 'الاسم يجب أن يكون 3 أحرف على الأقل');
        isValid = false;
    }

    // if (!isValidPhone(phone)) {
    //     showError('phone', 'الرجاء إدخال رقم هاتف صحيح (965...)');
    //     isValid = false;
    // }

    if (!service) {
        showError('service', 'الرجاء اختيار نوع الخدمة');
        isValid = false;
    }

    if (!isValidMessage(message)) {
        showError('message', 'الرسالة يجب أن تكون 10 أحرف على الأقل');
        isValid = false;
    }

    if (isValid) {
        // Create WhatsApp message
        const whatsappMessage = encodeURIComponent(
            `السلام عليكم،\n\nالاسم: ${name}\nالخدمة: ${service}\nالرسالة: ${message}`
        );

        // Send via WhatsApp (in production, you would send to a backend server)
        window.open(`https://wa.me/+96555270209?text=${whatsappMessage}`, '_blank');

        // Show success message
        formMessage.className = 'form-message success';
        formMessage.textContent = '✓ تم إرسال رسالتك بنجاح! سيتم التواصل معك قريباً.';

        // Reset form
        contactForm.reset();

        // Hide success message after 5 seconds
        setTimeout(() => {
            formMessage.className = 'form-message';
            formMessage.textContent = '';
        }, 5000);
    }
}

// Real-time validation feedback
document.getElementById('name').addEventListener('blur', function() {
    if (this.value && !isValidName(this.value)) {
        showError('name', 'الاسم يجب أن يكون 3 أحرف على الأقل');
    }
});

// document.getElementById('phone').addEventListener('blur', function() {
//     if (this.value && !isValidPhone(this.value)) {
//         showError('phone', 'الرجاء إدخال رقم هاتف صحيح');
//     }
// });

document.getElementById('message').addEventListener('blur', function() {
    if (this.value && !isValidMessage(this.value)) {
        showError('message', 'الرسالة يجب أن تكون 10 أحرف على الأقل');
    }
});

// ============================================
// SCROLL ANIMATION (AOS - Animate On Scroll)
// ============================================

class ScrollAnimator {
    constructor() {
        this.elements = document.querySelectorAll('[data-aos]');
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };
        this.observer = new IntersectionObserver(this.observeElements.bind(this), this.observerOptions);
        this.init();
    }

    init() {
        this.elements.forEach(element => {
            this.observer.observe(element);
        });
    }

    observeElements(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.aosDelay || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
                this.observer.unobserve(entry.target);
            }
        });
    }
}

// Initialize scroll animations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new ScrollAnimator();
});

// ============================================
// NAVBAR STYLING ON SCROLL
// ============================================

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// ============================================
// COUNTER ANIMATION (for statistics if added)
// ============================================

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ============================================
// KEYBOARD ACCESSIBILITY
// ============================================

// Close mobile menu with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Tab through form fields with Enter key support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'submit') {
        const form = e.target.closest('form');
        const inputs = Array.from(form.querySelectorAll('input, select, textarea'));
        const index = inputs.indexOf(e.target);
        if (index > -1 && index < inputs.length - 1) {
            inputs[index + 1].focus();
            e.preventDefault();
        }
    }
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Copy to clipboard function
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('تم النسخ بنجاح!');
    });
}

// Show notification
function showNotification(message, duration = 3000) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInUp 0.3s ease;
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInUp 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

// ============================================
// SERVICE WORKER (for PWA support - optional)
// ============================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment when you have a service worker file
        // navigator.serviceWorker.register('sw.js').catch(err => console.log('SW registration failed'));
    });
}

// ============================================
// ANALYTICS & TRACKING
// ============================================

// Track page interactions for analytics
function trackEvent(eventName, eventData = {}) {
    console.log('Event tracked:', eventName, eventData);
}

// Google Analytics Conversion Tracking
function trackConversion(eventName, location) {
    if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, {
            'event_category': 'Engagement',
            'event_label': location
        });
        console.log(`Conversion Tracked: ${eventName} at ${location}`);
    } else {
        console.warn('gtag is not defined, cannot track conversion');
    }
}

// Track when user clicks CTA buttons
document.querySelectorAll('[class*="btn"]').forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('CTA_Click', { button: btn.textContent.trim() });
    });
});

// Track form submission
contactForm.addEventListener('submit', () => {
    trackEvent('Form_Submit', { form: 'contact_form' });
    trackConversion('form_submission', 'contact_section');
});

// ============================================
// INITIALIZATION
// ============================================

console.log('✓ Carpentry Website Script Loaded Successfully');

// Log useful info in console
console.log('%c🪵 النجار المحترف', 'color: #8B6F47; font-size: 20px; font-weight: bold;');
console.log('%cWelcome to our carpentry services website!', 'color: #666; font-size: 12px;');
