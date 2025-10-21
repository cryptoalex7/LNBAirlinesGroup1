/**
 * LNB Airlines Login Page - Interactive JavaScript
 * Handles form validation, authentication, and user interactions
 */

// Mock user database for demo purposes
const mockUsers = {
    'sarah.johnson': {
        password: 'demo123',
        role: 'Flight Attendant',
        name: 'Sarah Johnson',
        department: 'Operations'
    },
    'admin': {
        password: 'admin123',
        role: 'Administrator',
        name: 'System Admin',
        department: 'IT'
    },
    'manager': {
        password: 'manager123',
        role: 'Manager',
        name: 'Operations Manager',
        department: 'Operations'
    }
};

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeLoginPage();
    setupEventListeners();
});

/**
 * Initialize the login page
 */
function initializeLoginPage() {
    console.log('LNB Airlines Login Page initialized');
    
    // Focus on username input
    const usernameInput = document.getElementById('username');
    if (usernameInput) {
        usernameInput.focus();
    }
    
    // Check for URL parameters (e.g., from logout)
    const urlParams = new URLSearchParams(window.location.search);
    const message = urlParams.get('message');
    if (message) {
        showToast(decodeURIComponent(message), 'info');
    }
}

/**
 * Setup all event listeners
 */
function setupEventListeners() {
    // Form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Demo button
    const demoBtn = document.getElementById('demoBtn');
    if (demoBtn) {
        demoBtn.addEventListener('click', useDemoCredentials);
    }
    
    // Password toggle
    const passwordToggle = document.getElementById('passwordToggle');
    if (passwordToggle) {
        passwordToggle.addEventListener('click', togglePasswordVisibility);
    }
    
    // Real-time validation
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    
    if (usernameInput) {
        usernameInput.addEventListener('blur', validateUsername);
        usernameInput.addEventListener('input', clearUsernameError);
    }
    
    if (passwordInput) {
        passwordInput.addEventListener('blur', validatePassword);
        passwordInput.addEventListener('input', clearPasswordError);
    }
    
    // Enter key handling
    document.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const activeElement = document.activeElement;
            if (activeElement && activeElement.tagName === 'INPUT') {
                e.preventDefault();
                handleLogin(e);
            }
        }
    });
}

/**
 * Handle login form submission
 */
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Clear previous errors
    clearAllErrors();
    
    // Validate inputs
    if (!validateForm(username, password)) {
        return;
    }
    
    // Show loading state
    setLoadingState(true);
    
    // Simulate API call delay
    setTimeout(() => {
        authenticateUser(username, password, rememberMe);
    }, 1500);
}

/**
 * Validate the entire form
 */
function validateForm(username, password) {
    let isValid = true;
    
    if (!validateUsername(username)) {
        isValid = false;
    }
    
    if (!validatePassword(password)) {
        isValid = false;
    }
    
    return isValid;
}

/**
 * Validate username
 */
function validateUsername(username) {
    const usernameError = document.getElementById('usernameError');
    
    if (!username) {
        showFieldError('usernameError', 'Username is required');
        return false;
    }
    
    if (username.length < 3) {
        showFieldError('usernameError', 'Username must be at least 3 characters');
        return false;
    }
    
    if (!/^[a-zA-Z0-9._-]+$/.test(username)) {
        showFieldError('usernameError', 'Username contains invalid characters');
        return false;
    }
    
    clearFieldError('usernameError');
    return true;
}

/**
 * Validate password
 */
function validatePassword(password) {
    if (!password) {
        showFieldError('passwordError', 'Password is required');
        return false;
    }
    
    if (password.length < 6) {
        showFieldError('passwordError', 'Password must be at least 6 characters');
        return false;
    }
    
    clearFieldError('passwordError');
    return true;
}

/**
 * Show field error
 */
function showFieldError(errorId, message) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

/**
 * Clear field error
 */
function clearFieldError(errorId) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

/**
 * Clear all form errors
 */
function clearAllErrors() {
    clearFieldError('usernameError');
    clearFieldError('passwordError');
    clearLoginError();
}

/**
 * Clear username error on input
 */
function clearUsernameError() {
    clearFieldError('usernameError');
}

/**
 * Clear password error on input
 */
function clearPasswordError() {
    clearFieldError('passwordError');
}

/**
 * Toggle password visibility
 */
function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.getElementById('passwordToggle');
    const icon = toggleBtn.querySelector('i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        passwordInput.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

/**
 * Use demo credentials
 */
function useDemoCredentials() {
    document.getElementById('username').value = 'sarah.johnson';
    document.getElementById('password').value = 'demo123';
    
    // Clear any errors
    clearAllErrors();
    
    // Show success message
    showToast('Demo credentials filled', 'info');
    
    // Focus on login button
    document.getElementById('loginBtn').focus();
}

/**
 * Authenticate user
 */
function authenticateUser(username, password, rememberMe) {
    const user = mockUsers[username];
    
    if (user && user.password === password) {
        // Successful login
        handleSuccessfulLogin(user, rememberMe);
    } else {
        // Failed login
        handleFailedLogin();
    }
}

/**
 * Handle successful login
 */
function handleSuccessfulLogin(user, rememberMe) {
    // Store user session
    const sessionData = {
        username: user.name,
        role: user.role,
        department: user.department,
        loginTime: new Date().toISOString()
    };
    
    if (rememberMe) {
        localStorage.setItem('lnb_user_session', JSON.stringify(sessionData));
    } else {
        sessionStorage.setItem('lnb_user_session', JSON.stringify(sessionData));
    }
    
    // Show success message
    showToast(`Welcome back, ${user.name}!`, 'success');
    
    // Show loading overlay
    showLoadingOverlay();
    
    // Redirect to dashboard after delay
    setTimeout(() => {
        window.location.href = 'employee-dashboard.html';
    }, 2000);
}

/**
 * Handle failed login
 */
function handleFailedLogin() {
    setLoadingState(false);
    showLoginError('Invalid username or password. Please try again.');
    
    // Clear password field
    document.getElementById('password').value = '';
    document.getElementById('password').focus();
    
    // Shake animation for error feedback
    const form = document.getElementById('loginForm');
    form.classList.add('shake');
    setTimeout(() => {
        form.classList.remove('shake');
    }, 500);
}

/**
 * Show login error
 */
function showLoginError(message) {
    const errorElement = document.getElementById('loginError');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

/**
 * Clear login error
 */
function clearLoginError() {
    const errorElement = document.getElementById('loginError');
    if (errorElement) {
        errorElement.classList.remove('show');
    }
}

/**
 * Set loading state
 */
function setLoadingState(loading) {
    const loginBtn = document.getElementById('loginBtn');
    const btnText = loginBtn.querySelector('.btn-text');
    const btnLoading = loginBtn.querySelector('.btn-loading');
    
    if (loading) {
        loginBtn.classList.add('loading');
        loginBtn.disabled = true;
    } else {
        loginBtn.classList.remove('loading');
        loginBtn.disabled = false;
    }
}

/**
 * Show loading overlay
 */
function showLoadingOverlay() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.add('show');
    }
}

/**
 * Show toast notification
 */
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';
    
    toast.innerHTML = `
        <div class="toast-icon">${icon}</div>
        <div class="toast-content">
            <h4>${type.charAt(0).toUpperCase() + type.slice(1)}</h4>
            <p>${message}</p>
        </div>
    `;
    
    container.appendChild(toast);
    
    // Show toast
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    // Remove toast after 4 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (container.contains(toast)) {
                container.removeChild(toast);
            }
        }, 300);
    }, 4000);
}

/**
 * Check if user is already logged in
 */
function checkExistingSession() {
    const sessionData = localStorage.getItem('lnb_user_session') || sessionStorage.getItem('lnb_user_session');
    
    if (sessionData) {
        try {
            const user = JSON.parse(sessionData);
            const loginTime = new Date(user.loginTime);
            const now = new Date();
            const hoursSinceLogin = (now - loginTime) / (1000 * 60 * 60);
            
            // If logged in within last 24 hours, redirect to dashboard
            if (hoursSinceLogin < 24) {
                showToast('Welcome back! Redirecting to dashboard...', 'info');
                setTimeout(() => {
                    window.location.href = 'employee-dashboard.html';
                }, 1500);
                return true;
            } else {
                // Clear expired session
                localStorage.removeItem('lnb_user_session');
                sessionStorage.removeItem('lnb_user_session');
            }
        } catch (e) {
            // Clear invalid session data
            localStorage.removeItem('lnb_user_session');
            sessionStorage.removeItem('lnb_user_session');
        }
    }
    
    return false;
}

/**
 * Utility function to validate email format (if needed)
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Utility function to generate secure password (for future use)
 */
function generateSecurePassword(length = 12) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
}

// Check for existing session on page load
document.addEventListener('DOMContentLoaded', function() {
    checkExistingSession();
});

// Export functions for external use
window.LNBLogin = {
    showToast,
    checkExistingSession,
    generateSecurePassword
};

// Add shake animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    
    .shake {
        animation: shake 0.5s ease-in-out;
    }
`;
document.head.appendChild(style);
