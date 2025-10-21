/**
 * LNB Airlines Staffing & Scheduling System - Interactive JavaScript
 * Handles navigation, chatbot demo, and interactive elements
 */

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive features
    initNavigation();
    initChatbotDemo();
    initScrollEffects();
    initMobileMenu();
    initSmoothScrolling();
});

/**
 * Navigation functionality
 * Handles active link highlighting and smooth scrolling
 */
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // Add click event listeners to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Smooth scroll to target section
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Update active link
                updateActiveLink(this);
            }
        });
    });
    
    // Update active link based on scroll position
    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

/**
 * Update active navigation link
 * @param {HTMLElement} activeLink - The currently active link
 */
function updateActiveLink(activeLink) {
    // Remove active class from all links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to clicked link
    activeLink.classList.add('active');
}

/**
 * Chatbot Demo functionality
 * Handles modal display and interactive chat simulation
 */
function initChatbotDemo() {
    const demoBtn = document.getElementById('demoBtn');
    const chatbotModal = document.getElementById('chatbotModal');
    const closeBtn = document.getElementById('closeChatbot');
    const sendBtn = document.getElementById('sendMessage');
    const chatInput = document.getElementById('chatbotInput');
    const messagesContainer = document.getElementById('chatbotMessages');
    
    // Sample responses for the chatbot demo
    const sampleResponses = [
        "I can help you request a shift change. What's your employee ID?",
        "Let me check your current schedule and available shifts.",
        "I've found 3 available shifts that match your preferences. Would you like to see them?",
        "Your shift request has been submitted for approval. You'll receive a notification within 2 hours.",
        "I can also help you check FAA compliance requirements for your upcoming flights.",
        "Is there anything else I can help you with regarding your schedule?"
    ];
    
    // Open chatbot modal
    if (demoBtn) {
        demoBtn.addEventListener('click', function() {
            chatbotModal.style.display = 'block';
            chatInput.focus();
            
            // Add entrance animation
            setTimeout(() => {
                chatbotModal.style.opacity = '1';
                chatbotModal.style.transform = 'translateY(0)';
            }, 10);
        });
    }
    
    // Close chatbot modal
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            closeChatbotModal();
        });
    }
    
    // Close modal when clicking outside
    chatbotModal.addEventListener('click', function(e) {
        if (e.target === chatbotModal) {
            closeChatbotModal();
        }
    });
    
    // Send message functionality
    if (sendBtn && chatInput) {
        sendBtn.addEventListener('click', function() {
            sendMessage();
        });
        
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    /**
     * Send a message in the chatbot
     */
    function sendMessage() {
        const message = chatInput.value.trim();
        if (message) {
            // Add user message
            addMessage(message, 'user');
            chatInput.value = '';
            
            // Simulate bot response after a short delay
            setTimeout(() => {
                const randomResponse = sampleResponses[Math.floor(Math.random() * sampleResponses.length)];
                addMessage(randomResponse, 'bot');
            }, 1000);
        }
    }
    
    /**
     * Add a message to the chat
     * @param {string} text - Message text
     * @param {string} type - Message type ('user' or 'bot')
     */
    function addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = `<p>${text}</p>`;
        
        messageDiv.appendChild(contentDiv);
        messagesContainer.appendChild(messageDiv);
        
        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        // Add typing animation for bot messages
        if (type === 'bot') {
            messageDiv.style.opacity = '0';
            messageDiv.style.transform = 'translateY(10px)';
            setTimeout(() => {
                messageDiv.style.transition = 'all 0.3s ease';
                messageDiv.style.opacity = '1';
                messageDiv.style.transform = 'translateY(0)';
            }, 100);
        }
    }
    
    /**
     * Close the chatbot modal
     */
    function closeChatbotModal() {
        chatbotModal.style.opacity = '0';
        chatbotModal.style.transform = 'translateY(20px)';
        setTimeout(() => {
            chatbotModal.style.display = 'none';
        }, 300);
    }
}

/**
 * Scroll effects and animations
 * Adds visual feedback based on scroll position
 */
function initScrollEffects() {
    const header = document.querySelector('.header');
    const featureCards = document.querySelectorAll('.feature-card');
    
    // Header background change on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = '#ffffff';
            header.style.backdropFilter = 'none';
        }
    });
    
    // Intersection Observer for feature cards animation
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe feature cards
    featureCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
}

/**
 * Mobile menu functionality
 * Handles mobile navigation toggle
 */
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });
    }
}

/**
 * Smooth scrolling for anchor links
 * Provides smooth scrolling behavior for all internal links
 */
function initSmoothScrolling() {
    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Utility function to add loading states to buttons
 * @param {HTMLElement} button - Button element
 * @param {string} text - Loading text
 */
function setButtonLoading(button, text = 'Loading...') {
    const originalText = button.textContent;
    button.textContent = text;
    button.disabled = true;
    
    return function resetButton() {
        button.textContent = originalText;
        button.disabled = false;
    };
}

/**
 * Utility function to show notifications
 * @param {string} message - Notification message
 * @param {string} type - Notification type ('success', 'error', 'info')
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${type === 'success' ? '#4ade80' : type === 'error' ? '#f87171' : '#60a5fa'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 1002;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Export functions for potential external use
window.LNBAirlines = {
    showNotification,
    setButtonLoading
};
