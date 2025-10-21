/**
 * LNB Airlines Employee Dashboard - Interactive JavaScript
 * Handles all dashboard functionality, modals, chatbot, and data management
 */

// Mock Data - In a real application, this would come from an API
const mockData = {
    myShifts: [
        {
            id: 1,
            date: '2024-01-15',
            time: '06:00 - 14:00',
            station: 'Gate A',
            role: 'Flight Attendant',
            status: 'confirmed',
            duration: '8h'
        },
        {
            id: 2,
            date: '2024-01-16',
            time: '14:00 - 22:00',
            station: 'Gate B',
            role: 'Flight Attendant',
            status: 'confirmed',
            duration: '8h'
        },
        {
            id: 3,
            date: '2024-01-17',
            time: '10:00 - 18:00',
            station: 'Terminal 1',
            role: 'Customer Service',
            status: 'confirmed',
            duration: '8h'
        },
        {
            id: 4,
            date: '2024-01-18',
            time: '22:00 - 06:00',
            station: 'Gate C',
            role: 'Flight Attendant',
            status: 'confirmed',
            duration: '8h'
        },
        {
            id: 5,
            date: '2024-01-19',
            time: '08:00 - 16:00',
            station: 'Gate A',
            role: 'Flight Attendant',
            status: 'confirmed',
            duration: '8h'
        }
    ],
    availableShifts: [
        {
            id: 101,
            date: '2024-01-20',
            time: '06:00 - 14:00',
            location: 'Gate A',
            role: 'Flight Attendant',
            duration: '8h',
            incentive: 0
        },
        {
            id: 102,
            date: '2024-01-20',
            time: '14:00 - 22:00',
            location: 'Gate B',
            role: 'Flight Attendant',
            duration: '8h',
            incentive: 0
        },
        {
            id: 103,
            date: '2024-01-21',
            time: '22:00 - 06:00',
            location: 'Gate C',
            role: 'Flight Attendant',
            duration: '8h',
            incentive: 50
        },
        {
            id: 104,
            date: '2024-01-22',
            time: '10:00 - 18:00',
            location: 'Terminal 1',
            role: 'Customer Service',
            duration: '8h',
            incentive: 0
        },
        {
            id: 105,
            date: '2024-01-23',
            time: '06:00 - 14:00',
            location: 'Gate A',
            role: 'Flight Attendant',
            duration: '8h',
            incentive: 25
        }
    ],
    incentives: [
        {
            id: 1,
            title: 'Gate C Night Shift',
            description: 'Overnight coverage needed',
            amount: 75,
            badge: 'High Demand',
            date: '2024-01-21'
        },
        {
            id: 2,
            title: 'Holiday Coverage',
            description: 'New Year\'s Day shifts',
            amount: 100,
            badge: 'Holiday',
            date: '2024-01-01'
        },
        {
            id: 3,
            title: 'Weekend Premium',
            description: 'Saturday-Sunday shifts',
            amount: 50,
            badge: 'Weekend',
            date: '2024-01-20'
        }
    ],
    alerts: [
        {
            id: 1,
            title: 'Gate C Shortage',
            description: 'Today 2:00 PM - 6:00 PM',
            type: 'urgent',
            action: 'pickup'
        },
        {
            id: 2,
            title: 'Weather Delay Expected',
            description: 'Flights may be delayed 1-2 hours',
            type: 'info',
            action: 'info'
        },
        {
            id: 3,
            title: 'Training Session',
            description: 'Safety protocol update - Jan 25',
            type: 'info',
            action: 'info'
        }
    ]
};

// Chatbot responses
const chatbotResponses = {
    'drop': [
        "I can help you drop a shift. Which shift would you like to drop?",
        "Please select the shift you want to drop from your upcoming schedule.",
        "I'll need to know which specific shift and the reason for dropping it."
    ],
    'pick': [
        "Here are some available shifts you can pick up:",
        "I found 2 available shifts that match your qualifications:",
        "Would you like to see the available shifts for pickup?"
    ],
    'default': [
        "I'm here to help with your scheduling needs. You can ask me about picking up shifts, dropping shifts, or any other scheduling questions.",
        "How can I assist you with your schedule today?",
        "I can help you with shift management, schedule changes, or answer questions about your work assignments."
    ]
};

// Global state
let selectedShiftId = null;
let selectedDropShiftId = null;

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in first
    if (checkUserSession()) {
        initializeDashboard();
        setupEventListeners();
        loadDashboardData();
    }
});

/**
 * Initialize the dashboard
 */
function initializeDashboard() {
    console.log('LNB Airlines Employee Dashboard initialized');
    
    // Set current date for date filter
    const dateFilter = document.getElementById('dateFilter');
    if (dateFilter) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        dateFilter.value = tomorrow.toISOString().split('T')[0];
    }
}

/**
 * Setup all event listeners
 */
function setupEventListeners() {
    // Quick action buttons
    document.getElementById('pickupAction')?.addEventListener('click', openPickupModal);
    document.getElementById('dropAction')?.addEventListener('click', openDropModal);
    document.getElementById('chatAction')?.addEventListener('click', openChatbot);
    
    // Modal controls
    document.getElementById('closePickupModal')?.addEventListener('click', closePickupModal);
    document.getElementById('closeDropModal')?.addEventListener('click', closeDropModal);
    document.getElementById('closeChatbot')?.addEventListener('click', closeChatbot);
    
    // Chatbot
    document.getElementById('chatbotFab')?.addEventListener('click', openChatbot);
    document.getElementById('sendMessage')?.addEventListener('click', sendChatMessage);
    document.getElementById('chatbotInput')?.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendChatMessage();
        }
    });
    
    // Filters
    document.getElementById('locationFilter')?.addEventListener('change', filterAvailableShifts);
    document.getElementById('dateFilter')?.addEventListener('change', filterAvailableShifts);
    
    // Modal actions
    document.getElementById('confirmDrop')?.addEventListener('click', confirmDropShift);
    document.getElementById('cancelDrop')?.addEventListener('click', closeDropModal);
    
    // Alert clicks
    setupAlertClicks();
    
    // Mobile menu (if needed)
    setupMobileMenu();
    
    // Sign out functionality
    setupSignOut();
}

/**
 * Load initial dashboard data
 */
function loadDashboardData() {
    loadMySchedule();
    loadAlerts();
    loadIncentives();
    loadAvailableShifts();
}

/**
 * Load my schedule data
 */
function loadMySchedule() {
    const tbody = document.getElementById('myScheduleBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    // Show next 5 shifts
    const nextShifts = mockData.myShifts.slice(0, 5);
    
    nextShifts.forEach(shift => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${formatDate(shift.date)}</td>
            <td>${shift.time}</td>
            <td>${shift.station}</td>
            <td>${shift.role}</td>
            <td><span class="status-badge status-${shift.status}">${shift.status}</span></td>
        `;
        tbody.appendChild(row);
    });
}

/**
 * Load alerts data
 */
function loadAlerts() {
    const container = document.getElementById('alertsList');
    if (!container) return;
    
    container.innerHTML = '';
    
    mockData.alerts.forEach(alert => {
        const alertElement = document.createElement('div');
        alertElement.className = 'alert-item';
        alertElement.innerHTML = `
            <h5>${alert.title}</h5>
            <p>${alert.description}</p>
        `;
        
        if (alert.action === 'pickup') {
            alertElement.addEventListener('click', () => {
                openPickupModal();
                showToast('Filtered to relevant shifts', 'info');
            });
        }
        
        container.appendChild(alertElement);
    });
}

/**
 * Load incentives data
 */
function loadIncentives() {
    const container = document.getElementById('incentivesList');
    if (!container) return;
    
    container.innerHTML = '';
    
    mockData.incentives.forEach(incentive => {
        const incentiveElement = document.createElement('div');
        incentiveElement.className = 'incentive-item';
        incentiveElement.innerHTML = `
            <div class="incentive-info">
                <h5>${incentive.title}</h5>
                <p>${incentive.description}</p>
            </div>
            <div class="incentive-amount">$${incentive.amount}</div>
            <span class="incentive-badge">${incentive.badge}</span>
        `;
        container.appendChild(incentiveElement);
    });
}

/**
 * Load available shifts data
 */
function loadAvailableShifts() {
    const tbody = document.getElementById('availableShiftsBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    mockData.availableShifts.forEach(shift => {
        const row = document.createElement('tr');
        row.className = 'shift-row';
        row.dataset.shiftId = shift.id;
        row.innerHTML = `
            <td>${formatDate(shift.date)}</td>
            <td>${shift.time}</td>
            <td>${shift.location}</td>
            <td>${shift.role}</td>
            <td>${shift.duration}</td>
            <td>
                <button class="btn btn-primary btn-sm pickup-shift-btn" data-shift-id="${shift.id}">
                    Pick Up
                </button>
            </td>
        `;
        
        // Add click handler for pickup
        const pickupBtn = row.querySelector('.pickup-shift-btn');
        pickupBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            pickupShift(shift.id);
        });
        
        tbody.appendChild(row);
    });
}

/**
 * Open pickup shift modal
 */
function openPickupModal() {
    const modal = document.getElementById('pickupModal');
    if (modal) {
        modal.style.display = 'block';
        loadAvailableShifts();
        filterAvailableShifts();
    }
}

/**
 * Close pickup shift modal
 */
function closePickupModal() {
    const modal = document.getElementById('pickupModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

/**
 * Open drop shift modal
 */
function openDropModal() {
    const modal = document.getElementById('dropModal');
    if (modal) {
        modal.style.display = 'block';
        loadMyShiftsForDrop();
    }
}

/**
 * Close drop shift modal
 */
function closeDropModal() {
    const modal = document.getElementById('dropModal');
    if (modal) {
        modal.style.display = 'none';
        selectedDropShiftId = null;
        document.getElementById('dropReason').value = '';
    }
}

/**
 * Load my shifts for dropping
 */
function loadMyShiftsForDrop() {
    const tbody = document.getElementById('myShiftsBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    // Only show shifts that are more than 24 hours away
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const droppableShifts = mockData.myShifts.filter(shift => {
        const shiftDate = new Date(shift.date);
        return shiftDate > tomorrow;
    });
    
    if (droppableShifts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--gray-500);">No shifts available for dropping (must be more than 24 hours away)</td></tr>';
        return;
    }
    
    droppableShifts.forEach(shift => {
        const row = document.createElement('tr');
        row.className = 'shift-row';
        row.dataset.shiftId = shift.id;
        row.innerHTML = `
            <td>
                <input type="radio" name="shiftSelect" value="${shift.id}" id="shift-${shift.id}">
            </td>
            <td>${formatDate(shift.date)}</td>
            <td>${shift.time}</td>
            <td>${shift.station}</td>
            <td>${shift.role}</td>
            <td><span class="status-badge status-${shift.status}">${shift.status}</span></td>
        `;
        
        // Add click handler for selection
        row.addEventListener('click', () => {
            const radio = row.querySelector('input[type="radio"]');
                            radio.checked = true;
                            selectedDropShiftId = shift.id;
                            
                            // Update visual selection
                            document.querySelectorAll('.shift-row').forEach(r => r.classList.remove('selected'));
                            row.classList.add('selected');
                        });
        
        tbody.appendChild(row);
    });
}

/**
 * Filter available shifts
 */
function filterAvailableShifts() {
    const locationFilter = document.getElementById('locationFilter')?.value;
    const dateFilter = document.getElementById('dateFilter')?.value;
    const tbody = document.getElementById('availableShiftsBody');
    
    if (!tbody) return;
    
    let filteredShifts = [...mockData.availableShifts];
    
    // Filter by location
    if (locationFilter) {
        filteredShifts = filteredShifts.filter(shift => shift.location === locationFilter);
    }
    
    // Filter by date
    if (dateFilter) {
        filteredShifts = filteredShifts.filter(shift => shift.date === dateFilter);
    }
    
    // Update table
    tbody.innerHTML = '';
    
    if (filteredShifts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--gray-500);">No shifts found matching your criteria</td></tr>';
        return;
    }
    
    filteredShifts.forEach(shift => {
        const row = document.createElement('tr');
        row.className = 'shift-row';
        row.dataset.shiftId = shift.id;
        row.innerHTML = `
            <td>${formatDate(shift.date)}</td>
            <td>${shift.time}</td>
            <td>${shift.location}</td>
            <td>${shift.role}</td>
            <td>${shift.duration}</td>
            <td>
                <button class="btn btn-primary btn-sm pickup-shift-btn" data-shift-id="${shift.id}">
                    Pick Up
                </button>
            </td>
        `;
        
        // Add click handler for pickup
        const pickupBtn = row.querySelector('.pickup-shift-btn');
        pickupBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            pickupShift(shift.id);
        });
        
        tbody.appendChild(row);
    });
}

/**
 * Pick up a shift
 */
function pickupShift(shiftId) {
    const shift = mockData.availableShifts.find(s => s.id === shiftId);
    if (!shift) return;
    
    // Confirm pickup
    if (confirm(`Are you sure you want to pick up this shift?\n\n${formatDate(shift.date)} - ${shift.time}\n${shift.location} - ${shift.role}`)) {
        // Move shift from available to my shifts
        const newShift = {
            id: mockData.myShifts.length + 1,
            date: shift.date,
            time: shift.time,
            station: shift.location,
            role: shift.role,
            status: 'confirmed',
            duration: shift.duration
        };
        
        mockData.myShifts.push(newShift);
        
        // Remove from available shifts
        mockData.availableShifts = mockData.availableShifts.filter(s => s.id !== shiftId);
        
        // Update displays
        loadMySchedule();
        loadAvailableShifts();
        filterAvailableShifts();
        
        // Show success message
        showToast('Shift picked up successfully!', 'success');
        
        // Close modal
        closePickupModal();
    }
}

/**
 * Confirm drop shift
 */
function confirmDropShift() {
    if (!selectedDropShiftId) {
        showToast('Please select a shift to drop', 'error');
        return;
    }
    
    const reason = document.getElementById('dropReason').value.trim();
    if (!reason) {
        showToast('Please provide a reason for dropping the shift', 'error');
        return;
    }
    
    // Find the shift
    const shift = mockData.myShifts.find(s => s.id === selectedDropShiftId);
    if (!shift) return;
    
    // Confirm drop
    if (confirm(`Are you sure you want to drop this shift?\n\n${formatDate(shift.date)} - ${shift.time}\n${shift.station} - ${shift.role}\n\nReason: ${reason}`)) {
        // Update shift status
        shift.status = 'pending approval';
        
        // Update displays
        loadMySchedule();
        
        // Show success message
        showToast('Shift drop request submitted for approval', 'success');
        
        // Close modal
        closeDropModal();
    }
}

/**
 * Open chatbot
 */
function openChatbot() {
    const drawer = document.getElementById('chatbotDrawer');
    if (drawer) {
        drawer.style.display = 'flex';
        drawer.classList.add('open');
        document.getElementById('chatbotInput').focus();
    }
}

/**
 * Close chatbot
 */
function closeChatbot() {
    const drawer = document.getElementById('chatbotDrawer');
    if (drawer) {
        drawer.classList.remove('open');
        setTimeout(() => {
            drawer.style.display = 'none';
        }, 300);
    }
}

/**
 * Send chat message
 */
function sendChatMessage() {
    const input = document.getElementById('chatbotInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    input.value = '';
    
    // Generate bot response
    setTimeout(() => {
        const response = generateBotResponse(message);
        addChatMessage(response, 'bot');
    }, 1000);
}

/**
 * Add message to chat
 */
function addChatMessage(text, type) {
    const container = document.getElementById('chatbotMessages');
    if (!container) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = `<p>${text}</p>`;
    
    messageDiv.appendChild(contentDiv);
    container.appendChild(messageDiv);
    
    // Scroll to bottom
    container.scrollTop = container.scrollHeight;
}

/**
 * Generate bot response
 */
function generateBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('drop')) {
        const responses = chatbotResponses.drop;
        return responses[Math.floor(Math.random() * responses.length)];
    } else if (lowerMessage.includes('pick')) {
        const responses = chatbotResponses.pick;
        return responses[Math.floor(Math.random() * responses.length)];
    } else {
        const responses = chatbotResponses.default;
        return responses[Math.floor(Math.random() * responses.length)];
    }
}

/**
 * Setup alert click handlers
 */
function setupAlertClicks() {
    // Alerts that link to pickup shifts are handled in loadAlerts()
}

/**
 * Setup mobile menu
 */
function setupMobileMenu() {
    // Mobile menu functionality can be added here if needed
}

/**
 * Setup sign out functionality
 */
function setupSignOut() {
    const signOutLink = document.querySelector('a[href="#signout"]');
    if (signOutLink) {
        signOutLink.addEventListener('click', function(e) {
            e.preventDefault();
            handleSignOut();
        });
    }
}

/**
 * Handle sign out
 */
function handleSignOut() {
    // Show confirmation dialog
    if (confirm('Are you sure you want to sign out?')) {
        // Clear session data
        localStorage.removeItem('lnb_user_session');
        sessionStorage.removeItem('lnb_user_session');
        
        // Show success message
        showToast('You have been signed out successfully', 'info');
        
        // Redirect to login page after a short delay
        setTimeout(() => {
            window.location.href = 'login.html?message=' + encodeURIComponent('You have been signed out successfully');
        }, 1000);
    }
}

/**
 * Check if user is logged in
 */
function checkUserSession() {
    const sessionData = localStorage.getItem('lnb_user_session') || sessionStorage.getItem('lnb_user_session');
    
    if (!sessionData) {
        // No session found, redirect to login
        window.location.href = 'login.html?message=' + encodeURIComponent('Please sign in to access the dashboard');
        return false;
    }
    
    try {
        const user = JSON.parse(sessionData);
        const loginTime = new Date(user.loginTime);
        const now = new Date();
        const hoursSinceLogin = (now - loginTime) / (1000 * 60 * 60);
        
        // If session is older than 24 hours, redirect to login
        if (hoursSinceLogin > 24) {
            localStorage.removeItem('lnb_user_session');
            sessionStorage.removeItem('lnb_user_session');
            window.location.href = 'login.html?message=' + encodeURIComponent('Your session has expired. Please sign in again.');
            return false;
        }
        
        // Update user info in the header if needed
        updateUserInfo(user);
        return true;
    } catch (e) {
        // Invalid session data, clear and redirect
        localStorage.removeItem('lnb_user_session');
        sessionStorage.removeItem('lnb_user_session');
        window.location.href = 'login.html?message=' + encodeURIComponent('Invalid session. Please sign in again.');
        return false;
    }
}

/**
 * Update user info in the header
 */
function updateUserInfo(user) {
    const userNameElement = document.querySelector('.user-name');
    const userRoleElement = document.querySelector('.user-role');
    
    if (userNameElement && user.name) {
        userNameElement.textContent = user.name;
    }
    
    if (userRoleElement && user.role) {
        userRoleElement.textContent = user.role;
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
    
    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (container.contains(toast)) {
                container.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

/**
 * Format date for display
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
    });
}

/**
 * Utility function to update mock data
 */
function updateMockData() {
    // This function can be used to update mock data in real-time
    // In a real application, this would make API calls
    console.log('Mock data updated');
}

// Export functions for external use
window.LNBEmployee = {
    showToast,
    updateMockData,
    mockData
};
