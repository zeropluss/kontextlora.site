/* =========================================
   KONTEKST LORA - MAIN JAVASCRIPT
   Gaming Website - Indonesian Language
   ========================================= */

// Global Variables
const gameModal = document.getElementById('gameModal');
const gameIframe = document.getElementById('gameIframe');
const backToTop = document.getElementById('backToTop');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

// Main initialization function
function initializeWebsite() {
    // Navigation
    initializeNavigation();
    
    // Scroll effects
    initializeScrollEffects();
    
    // Game functionality
    initializeGameFunctionality();
    
    // Newsletter form
    initializeNewsletter();
    
    // Search functionality
    initializeSearch();
    
    // Back to top button
    initializeBackToTop();
    
    // Animations
    initializeAnimations();
    
    // Analytics
    initializeAnalytics();
    
    console.log('Kontekst Lora website initialized successfully!');
}

// Navigation functionality
function initializeNavigation() {
    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Close mobile menu on link click
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                closeMobileMenu();
            }
        });
    });
    
    // Close mobile menu on outside click
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            closeMobileMenu();
        }
    });
    
    // Header scroll effect
    window.addEventListener('scroll', handleHeaderScroll);
    
    // Active navigation highlighting
    highlightActiveNavigation();
}

// Toggle mobile menu
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    document.body.classList.toggle('menu-open');
    
    // Animate hamburger menu
    const icon = navToggle.querySelector('.nav-toggle-icon');
    if (navMenu.classList.contains('active')) {
        icon.style.transform = 'rotate(45deg)';
    } else {
        icon.style.transform = 'rotate(0deg)';
    }
}

// Close mobile menu
function closeMobileMenu() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    document.body.classList.remove('menu-open');
    
    const icon = navToggle.querySelector('.nav-toggle-icon');
    icon.style.transform = 'rotate(0deg)';
}

// Header scroll effect
function handleHeaderScroll() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

// Highlight active navigation
function highlightActiveNavigation() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
}

// Scroll effects
function initializeScrollEffects() {
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Parallax effect for hero section
    window.addEventListener('scroll', handleParallaxEffect);
    
    // Intersection Observer for animations
    initializeIntersectionObserver();
}

// Parallax effect
function handleParallaxEffect() {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroBackground) {
        const rate = scrolled * -0.5;
        heroBackground.style.transform = `translateY(${rate}px)`;
    }
}

// Intersection Observer for scroll animations
function initializeIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-in-up');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.game-card, .category-card, .blog-card');
    animateElements.forEach(el => observer.observe(el));
}

// Game functionality
function initializeGameFunctionality() {
    // Close modal button
    const closeModal = document.getElementById('closeModal');
    if (closeModal) {
        closeModal.addEventListener('click', closeGameModal);
    }
    
    // Close modal on outside click
    if (gameModal) {
        gameModal.addEventListener('click', function(e) {
            if (e.target === gameModal) {
                closeGameModal();
            }
        });
    }
    
    // ESC key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && gameModal.classList.contains('active')) {
            closeGameModal();
        }
    });
}

// Play game function
function playGame(gameSlug) {
    const gameData = getGameData(gameSlug);
    if (gameData) {
        openGameModal(gameData);
        trackGamePlay(gameSlug);
    }
}

// Get game data
function getGameData(gameSlug) {
    // This would typically come from a database or API
    const games = {
        'robo-tracker': {
            title: 'Robo Tracker',
            url: 'https://play.gamepix.com/robo-tracker/embed?sid=1'
        },
        'spell-caster-io': {
            title: 'Spell Caster IO',
            url: 'https://play.gamepix.com/spell-caster-io/embed?sid=1'
        },
        'time-master': {
            title: 'Time Master',
            url: 'https://play.gamepix.com/time-master/embed?sid=1'
        }
        // Add more games as needed
    };
    
    return games[gameSlug] || null;
}

// Open game modal
function openGameModal(gameData) {
    if (gameModal && gameIframe) {
        gameIframe.src = gameData.url;
        gameModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Track modal open
        if (typeof gtag !== 'undefined') {
            gtag('event', 'game_modal_open', {
                'event_category': 'Games',
                'event_label': gameData.title
            });
        }
    }
}

// Close game modal
function closeGameModal() {
    if (gameModal && gameIframe) {
        gameModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Clear iframe src to stop game
        setTimeout(() => {
            gameIframe.src = '';
        }, 300);
        
        // Track modal close
        if (typeof gtag !== 'undefined') {
            gtag('event', 'game_modal_close', {
                'event_category': 'Games'
            });
        }
    }
}

// Track game play
function trackGamePlay(gameSlug) {
    // Update play count in localStorage
    const playCountKey = `game_plays_${gameSlug}`;
    const currentCount = localStorage.getItem(playCountKey) || 0;
    localStorage.setItem(playCountKey, parseInt(currentCount) + 1);
    
    // Send analytics event
    if (typeof gtag !== 'undefined') {
        gtag('event', 'game_play', {
            'event_category': 'Games',
            'event_label': gameSlug,
            'value': 1
        });
    }
}

// Newsletter functionality
function initializeNewsletter() {
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
}

// Handle newsletter submission
function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const emailInput = e.target.querySelector('.newsletter-input');
    const submitBtn = e.target.querySelector('.newsletter-btn');
    const email = emailInput.value.trim();
    
    if (!isValidEmail(email)) {
        showNotification('Masukkan alamat email yang valid!', 'error');
        return;
    }
    
    // Show loading state
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Memproses...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Store email in localStorage (in real app, send to server)
        const subscribers = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
        if (!subscribers.includes(email)) {
            subscribers.push(email);
            localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
            showNotification('Berhasil berlangganan newsletter!', 'success');
            emailInput.value = '';
        } else {
            showNotification('Email sudah terdaftar!', 'info');
        }
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Track newsletter signup
        if (typeof gtag !== 'undefined') {
            gtag('event', 'newsletter_signup', {
                'event_category': 'Newsletter',
                'event_label': 'Header'
            });
        }
    }, 1500);
}

// Validate email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Search functionality
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
        
        // Search suggestions (debounced)
        let searchTimeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                showSearchSuggestions(this.value);
            }, 300);
        });
    }
}

// Perform search
function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    
    if (query.length > 0) {
        // In a real app, this would redirect to search results page
        window.location.href = `/games/?search=${encodeURIComponent(query)}`;
        
        // Track search
        if (typeof gtag !== 'undefined') {
            gtag('event', 'search', {
                'search_term': query
            });
        }
    }
}

// Show search suggestions
function showSearchSuggestions(query) {
    if (query.length < 2) return;
    
    // This would typically query a database or API
    const suggestions = [
        'Robo Tracker',
        'Spell Caster IO',
        'Time Master',
        'Game Aksi',
        'Game Puzzle'
    ].filter(item => 
        item.toLowerCase().includes(query.toLowerCase())
    );
    
    // Display suggestions (implement UI as needed)
    console.log('Search suggestions:', suggestions);
}

// Back to top functionality
function initializeBackToTop() {
    if (backToTop) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        
        // Smooth scroll to top
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            // Track back to top usage
            if (typeof gtag !== 'undefined') {
                gtag('event', 'back_to_top', {
                    'event_category': 'Navigation'
                });
            }
        });
    }
}

// Animation utilities
function initializeAnimations() {
    // Add stagger animation to grid items
    const gameCards = document.querySelectorAll('.game-card');
    gameCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Add fade-in class to sections as they come into view
    const sections = document.querySelectorAll('section');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => sectionObserver.observe(section));
}

// Analytics initialization
function initializeAnalytics() {
    // Track page view
    if (typeof gtag !== 'undefined') {
        gtag('event', 'page_view', {
            'page_title': document.title,
            'page_location': window.location.href
        });
    }
    
    // Track scroll depth
    trackScrollDepth();
    
    // Track time on page
    trackTimeOnPage();
}

// Track scroll depth
function trackScrollDepth() {
    const scrollThresholds = [25, 50, 75, 90];
    let trackedThresholds = [];
    
    window.addEventListener('scroll', () => {
        const scrollPercent = Math.round(
            (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
        );
        
        scrollThresholds.forEach(threshold => {
            if (scrollPercent >= threshold && !trackedThresholds.includes(threshold)) {
                trackedThresholds.push(threshold);
                
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'scroll_depth', {
                        'event_category': 'Engagement',
                        'event_label': `${threshold}%`,
                        'value': threshold
                    });
                }
            }
        });
    });
}

// Track time on page
function trackTimeOnPage() {
    let startTime = Date.now();
    
    window.addEventListener('beforeunload', () => {
        const timeSpent = Math.round((Date.now() - startTime) / 1000);
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'time_on_page', {
                'event_category': 'Engagement',
                'value': timeSpent
            });
        }
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-message">${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 1rem;
        max-width: 300px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    // Add to document
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: transparent;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
    `;
    
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease-out forwards';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Get notification color based on type
function getNotificationColor(type) {
    const colors = {
        'success': '#28a745',
        'error': '#dc3545',
        'warning': '#ffc107',
        'info': '#17a2b8'
    };
    return colors[type] || colors.info;
}

// Utility functions
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func.apply(this, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(this, args);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    
    if (typeof gtag !== 'undefined') {
        gtag('event', 'javascript_error', {
            'event_category': 'Errors',
            'event_label': e.error.message,
            'value': 1
        });
    }
});

// Performance monitoring
window.addEventListener('load', () => {
    // Log load time
    setTimeout(() => {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`Page load time: ${loadTime}ms`);
        
        if (typeof gtag !== 'undefined') {
            gtag('event', 'page_load_time', {
                'event_category': 'Performance',
                'value': loadTime
            });
        }
    }, 0);
});

// Export functions for global use
window.playGame = playGame;
window.showNotification = showNotification;