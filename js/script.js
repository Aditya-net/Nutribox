// Nutribox Website - Interactive JavaScript

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            hamburger.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offset = 70; // Account for fixed navbar
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
            navbar.style.padding = '0.7rem 0';
        } else {
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            navbar.style.padding = '1rem 0';
        }
    });

    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (name && email && message) {
                // In a real application, you would send this data to a server
                console.log('Form submitted:', { name, email, message });
                
                // Show success message
                alert(`Thank you, ${name}! Your message has been received. We'll get back to you at ${email} soon.`);
                
                // Reset form
                contactForm.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });
    }

    // Delivery Area Check Button
    const checkAreaBtn = document.querySelector('.btn-check-area');
    
    if (checkAreaBtn) {
        checkAreaBtn.addEventListener('click', () => {
            const pincode = prompt('Enter your pincode to check delivery availability:');
            
            if (pincode) {
                // In a real application, you would check this against a database or API
                // For demo purposes, we'll accept any 6-digit pincode
                if (pincode.length === 6 && !isNaN(pincode)) {
                    alert(`Great news! We deliver to pincode ${pincode}. 🎉\n\nSubscribe now to get started!`);
                } else {
                    alert('Please enter a valid 6-digit pincode.');
                }
            }
        });
    }

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Add stagger effect for grid items
                if (entry.target.classList.contains('plan-card') || 
                    entry.target.classList.contains('menu-item') || 
                    entry.target.classList.contains('testimonial-card')) {
                    const items = entry.target.parentElement.children;
                    Array.from(items).forEach((item, index) => {
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe sections for animation
    const animatedSections = document.querySelectorAll('.plan-card, .menu-item, .testimonial-card, .feature-item, .step');
    
    animatedSections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Add active class to nav links based on scroll position
    const sections = document.querySelectorAll('section[id]');
    
    const highlightNav = () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.style.color = '#4CAF50';
            } else if (navLink) {
                navLink.style.color = '#333333';
            }
        });
    };

    window.addEventListener('scroll', highlightNav);

    // Plan card hover effects enhancement
    const planCards = document.querySelectorAll('.plan-card');
    
    planCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            planCards.forEach(c => {
                if (c !== card && !c.classList.contains('featured')) {
                    c.style.opacity = '0.7';
                }
            });
        });
        
        card.addEventListener('mouseleave', () => {
            planCards.forEach(c => {
                c.style.opacity = '1';
            });
        });
    });

    // Login button interaction (placeholder)
    const loginBtn = document.querySelector('.btn-login');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Login/Sign Up functionality coming soon! 🚀\n\nThis would typically open a modal or redirect to an authentication page.');
        });
    }

    // Add bounce effect to CTA buttons on hero section
    const heroButtons = document.querySelectorAll('.hero-buttons .btn');
    
    heroButtons.forEach((btn, index) => {
        setTimeout(() => {
            btn.style.animation = 'bounce 1s ease';
        }, 1000 + (index * 200));
    });

    // Dynamic year in footer
    const currentYear = new Date().getFullYear();
    const footerText = document.querySelector('.footer-bottom p');
    
    if (footerText && footerText.textContent.includes('2025')) {
        footerText.textContent = footerText.textContent.replace('2025', currentYear);
    }

    // Add loading indicator for images (if needed)
    const menuImages = document.querySelectorAll('.menu-image');
    
    menuImages.forEach(img => {
        img.style.transition = 'transform 0.3s ease';
    });

    // Console welcome message
    console.log('%c🥗 Welcome to Nutribox!', 'color: #4CAF50; font-size: 20px; font-weight: bold;');
    console.log('%cHealthy eating made simple and convenient.', 'color: #FFA726; font-size: 14px;');
    console.log('%cInterested in our tech stack? We use HTML5, CSS3, and Vanilla JavaScript!', 'color: #666; font-size: 12px;');

    // Performance logging (for development)
    window.addEventListener('load', () => {
        const loadTime = performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
    });

    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
        // ESC key closes mobile menu
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });

    // Testimonial cards animation on view
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    const testimonialObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('fade-in');
                }, index * 150);
            }
        });
    }, { threshold: 0.2 });

    testimonialCards.forEach(card => {
        testimonialObserver.observe(card);
    });
});

// Utility function for form validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Export for potential use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validateEmail };
}
