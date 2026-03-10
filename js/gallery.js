/**
 * KENYAN MUSIC GALLERY - INTERACTIVE FEATURES
 * Handles video modal, smooth scrolling, and UI interactions
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // VIDEO MODAL FUNCTIONALITY
    // ==========================================
    
    const modal = document.getElementById('video-modal');
    const modalContent = modal.querySelector('.video-container');
    const closeBtn = modal.querySelector('.close-modal');
    const playButtons = document.querySelectorAll('.play-btn');
    const artistMedia = document.querySelectorAll('.artist-media');
    
    let currentIframe = null;
    
    // Function to open modal with video
    function openVideoModal(videoId) {
        // Create iframe
        const iframe = document.createElement('iframe');
        iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        
        // Clear previous content and add new iframe
        modalContent.innerHTML = '';
        modalContent.appendChild(iframe);
        currentIframe = iframe;
        
        // Show modal
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Add entrance animation
        modal.style.animation = 'fadeIn 0.3s ease';
    }
    
    // Function to close modal
    function closeVideoModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Restore scrolling
        
        // Clear iframe after animation
        setTimeout(() => {
            modalContent.innerHTML = '';
            currentIframe = null;
        }, 300);
    }
    
    // Event listeners for play buttons
    playButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const videoId = this.getAttribute('data-video-id');
            openVideoModal(videoId);
        });
    });
    
    // Event listeners for artist media (image click)
    artistMedia.forEach(media => {
        media.addEventListener('click', function() {
            const videoId = this.getAttribute('data-video-id');
            openVideoModal(videoId);
        });
        
        // Add keyboard accessibility
        media.setAttribute('tabindex', '0');
        media.setAttribute('role', 'button');
        media.setAttribute('aria-label', 'Play video');
        
        media.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const videoId = this.getAttribute('data-video-id');
                openVideoModal(videoId);
            }
        });
    });
    
    // Close button event
    closeBtn.addEventListener('click', closeVideoModal);
    
    // Close on background click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeVideoModal();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeVideoModal();
        }
    });
    
    // ==========================================
    // SMOOTH SCROLLING FOR NAVIGATION
    // ==========================================
    
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    navbarCollapse.classList.remove('show');
                }
            }
        });
    });
    
    // ==========================================
    // NAVBAR SCROLL EFFECT
    // ==========================================
    
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add/remove scrolled class for styling
        if (currentScroll > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
        
        // Hide/show navbar on scroll direction
        if (currentScroll > lastScroll && currentScroll > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
    
    // ==========================================
    // CARD REVEAL ANIMATION ON SCROLL
    // ==========================================
    
    const cards = document.querySelectorAll('.card');
    
    const revealCards = () => {
        cards.forEach((card, index) => {
            const cardTop = card.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (cardTop < windowHeight - 100) {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 100); // Staggered animation
            }
        });
    };
    
    // Initialize cards for animation
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Trigger on load and scroll
    window.addEventListener('load', revealCards);
    window.addEventListener('scroll', revealCards);
    
    // ==========================================
    // FORM VALIDATION ENHANCEMENT
    // ==========================================
    
    const contactForm = document.querySelector('#contact form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            if (!this.checkValidity()) {
                e.preventDefault();
                e.stopPropagation();
                
                // Shake animation for invalid fields
                const invalidFields = this.querySelectorAll(':invalid');
                invalidFields.forEach(field => {
                    field.style.animation = 'shake 0.5s';
                    setTimeout(() => {
                        field.style.animation = '';
                    }, 500);
                });
            }
            
            this.classList.add('was-validated');
        });
    }
    
    // Add shake animation keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
        }
    `;
    document.head.appendChild(style);
    
    // ==========================================
    // SOCIAL ICONS INTERACTION
    // ==========================================
    
    const socialIcons = document.querySelectorAll('.social-icon');
    
    socialIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) rotate(5deg)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotate(0)';
        });
    });
    
    // ==========================================
    // LAZY LOADING FOR IMAGES
    // ==========================================
    
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    // ==========================================
    // BREADCRUMB DYNAMIC UPDATE
    // ==========================================
    
    const breadcrumbActive = document.querySelector('.breadcrumb-item.active');
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        if (current && breadcrumbActive) {
            const formatted = current.charAt(0).toUpperCase() + current.slice(1);
            breadcrumbActive.textContent = formatted;
        }
    });
    
    // ==========================================
    // PRELOAD YOUTUBE THUMBNAILS
    // ==========================================
    
    const preloadThumbnails = () => {
        artistMedia.forEach(media => {
            const videoId = media.getAttribute('data-video-id');
            const img = new Image();
            img.src = `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
        });
    };
    
    // Preload after initial page load
    window.addEventListener('load', () => {
        setTimeout(preloadThumbnails, 1000);
    });
    
    console.log('🎵 Kenyan Music Gallery loaded successfully!');
});