// Data Storage
let events = [
    {
        id: 1,
        name: "Tech Summit 2024",
        date: "2024-02-15",
        time: "10:00",
        location: "Main Auditorium",
        description: "Annual technology summit featuring industry leaders and innovators.",
        category: "Technical",
        maxParticipants: 200,
        registered: [],
        feedback: []
    },
    {
        id: 2,
        name: "Spring Cultural Fest",
        date: "2024-02-20",
        time: "18:00",
        location: "Open Ground",
        description: "Celebrate spring with music, dance, and cultural performances.",
        category: "Cultural",
        maxParticipants: 500,
        registered: [],
        feedback: []
    },
    {
        id: 3,
        name: "AI Workshop",
        date: "2024-02-25",
        time: "14:00",
        location: "Lab Building",
        description: "Hands-on workshop on artificial intelligence and machine learning.",
        category: "Workshop",
        maxParticipants: 50,
        registered: [],
        feedback: []
    }
];

let currentUser = null;
let currentRole = null;
let editingEventId = null;
let selectedRating = 0;
let feedbackEventId = null;

// Initialize
// Utility Functions
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function calculateAverageRating(event) {
    if (!event.feedback || event.feedback.length === 0) return 0;
    const sum = event.feedback.reduce((acc, curr) => acc + curr.rating, 0);
    return sum / event.feedback.length;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === fullStars && hasHalfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

function updateStats() {
    const totalEvents = events.length;
    const totalRegistrations = events.reduce((sum, event) => sum + event.registered.length, 0);
    const upcomingEvents = events.filter(event => new Date(event.date) >= new Date()).length;
    const avgRating = events.length > 0 
        ? (events.reduce((sum, event) => sum + calculateAverageRating(event), 0) / events.length).toFixed(1)
        : 0;

    document.getElementById('totalEvents').textContent = totalEvents;
    document.getElementById('totalRegistrations').textContent = totalRegistrations;
    document.getElementById('upcomingEvents').textContent = upcomingEvents;
    document.getElementById('avgRating').textContent = avgRating;
}

document.addEventListener('DOMContentLoaded', function() {
    try {
        const savedEvents = localStorage.getItem('events');
        if (savedEvents) {
            events = JSON.parse(savedEvents);
        }
        document.getElementById('loginForm').addEventListener('submit', handleLogin);
        
        // Initialize event listeners for dynamic content using event delegation
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('feedback-star') || e.target.closest('.feedback-star')) {
                const star = e.target.classList.contains('feedback-star') ? e.target : e.target.closest('.feedback-star');
                selectedRating = parseInt(star.dataset.rating);
                updateStarDisplay();
            }
        });
        
        updateStats();
        displayEvents();
    } catch (error) {
        console.error('Error initializing application:', error);
        showNotification('Error initializing application. Please refresh the page.', 'error');
    }
});

// Login Handler
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const role = document.getElementById('userRole').value;

    if ((role === 'admin' && email === 'admin@campus.com' && password === 'admin123') ||
        (role === 'user' && email === 'user@campus.com' && password === 'user123')) {

        currentUser = email.split('@')[0];
        currentRole = role;
        document.getElementById('currentUser').textContent = currentUser;
        if (role === 'admin') {
            document.getElementById('adminPanelBtn').classList.remove('hidden');
        }
        document.getElementById('loginPage').classList.add('hidden');
        document.getElementById('mainApp').classList.remove('hidden');
        showHome();
        showNotification('Login successful!', 'success');
    } else {
        showNotification('Invalid credentials!', 'error');
    }
}

function logout() {
    currentUser = null;
    currentRole = null;
    document.getElementById('loginPage').classList.remove('hidden');
    document.getElementById('mainApp').classList.add('hidden');
    document.getElementById('loginForm').reset();
    showNotification('Logged out successfully!', 'info');
}

function showHome() {
    hideAllPages();
    document.getElementById('homePage').classList.remove('hidden');
    displayEvents();
    updateStats();
}

function showAdminPanel() {
    hideAllPages();
    document.getElementById('adminPanel').classList.remove('hidden');
    displayAdminEvents();
}

function showMyRegistrations() {
    hideAllPages();
    document.getElementById('myRegistrations').classList.remove('hidden');
    displayMyRegistrations();
}

function hideAllPages() {
    document.getElementById('homePage').classList.add('hidden');
    document.getElementById('adminPanel').classList.add('hidden');
    document.getElementById('myRegistrations').classList.add('hidden');
}

// ---------- EVENT DISPLAY ----------
function displayEvents(filteredEvents = null) {
    const eventsToDisplay = filteredEvents || events;
    const grid = document.getElementById('eventsGrid');

    if (eventsToDisplay.length === 0) {
        grid.innerHTML = '<div class="col-span-full text-center py-12 text-gray-500">No events found</div>';
        return;
    }

    grid.innerHTML = eventsToDisplay.map(event => {
        const isRegistered = event.registered.includes(currentUser);
        const spotsLeft = event.maxParticipants - event.registered.length;
        const avgRating = calculateAverageRating(event);

        return `
        <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover fade-in">
            <div class="h-48 bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <i class="fas fa-calendar-alt text-white text-6xl"></i>
            </div>
            <div class="p-6">
                <div class="flex justify-between items-start mb-3">
                    <h3 class="text-xl font-bold text-gray-800">${event.name}</h3>
                    <span class="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm">${event.category}</span>
                </div>
                <div class="space-y-2 text-gray-600 mb-4">
                    <p><i class="fas fa-calendar mr-2"></i>${formatDate(event.date)}</p>
                    <p><i class="fas fa-clock mr-2"></i>${event.time}</p>
                    <p><i class="fas fa-map-marker-alt mr-2"></i>${event.location}</p>
                    <p><i class="fas fa-users mr-2"></i>${spotsLeft} spots left</p>
                </div>
                <p class="text-gray-700 mb-4 line-clamp-2">${event.description}</p>
                ${avgRating > 0 ? `
                    <div class="flex items-center mb-4">
                        <div class="flex text-yellow-400">${generateStars(avgRating)}</div>
                        <span class="ml-2 text-gray-600">(${avgRating.toFixed(1)})</span>
                    </div>` : ''}
                <div class="flex gap-2">
                    <button onclick="viewEventDetails(${event.id})" class="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
                        <i class="fas fa-info-circle mr-2"></i>Details
                    </button>
                    ${!isRegistered && spotsLeft > 0 ? `
                        <button onclick="registerForEvent(${event.id})" class="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition">
                            <i class="fas fa-user-plus mr-2"></i>Register
                        </button>` : ''}
                    ${isRegistered ? `
                        <button onclick="openFeedbackModal(${event.id})" class="flex-1 bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition">
                            <i class="fas fa-star mr-2"></i>Rate
                        </button>` : ''}
                </div>
            </div>
        </div>`;
    }).join('');
}


// Event Management Functions
function saveEvents() {
    localStorage.setItem('events', JSON.stringify(events));
}

function getEventById(id) {
    return events.find(event => event.id === id);
}

function viewEventDetails(eventId) {
    const event = getEventById(eventId);
    if (!event) return;
    
    const modal = document.getElementById('eventDetailsModal');
    const isRegistered = event.registered.includes(currentUser);
    const spotsLeft = event.maxParticipants - event.registered.length;
    
    modal.innerHTML = `
        <div class="bg-white rounded-xl p-6 w-full max-w-2xl">
            <div class="flex justify-between items-start mb-4">
                <h2 class="text-2xl font-bold text-gray-800">${event.name}</h2>
                <button onclick="closeModal('eventDetailsModal')" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-times text-2xl"></i>
                </button>
            </div>
            <div class="grid md:grid-cols-2 gap-6">
                <div>
                    <div class="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl p-6 text-center mb-4">
                        <i class="fas fa-calendar-alt text-6xl text-purple-500 mb-4"></i>
                        <h3 class="text-xl font-semibold text-gray-800">${event.category} Event</h3>
                    </div>
                    <div class="space-y-3">
                        <p><i class="fas fa-calendar-day text-purple-500 w-5"></i> ${formatDate(event.date)}</p>
                        <p><i class="fas fa-clock text-purple-500 w-5"></i> ${event.time}</p>
                        <p><i class="fas fa-map-marker-alt text-purple-500 w-5"></i> ${event.location}</p>
                        <p><i class="fas fa-users text-purple-500 w-5"></i> ${spotsLeft} of ${event.maxParticipants} spots available</p>
                        ${isRegistered ? '<p class="text-green-600 font-medium"><i class="fas fa-check-circle"></i> You are registered</p>' : ''}
                    </div>
                </div>
                <div>
                    <h3 class="text-lg font-semibold mb-2">Event Description</h3>
                    <p class="text-gray-700 mb-4">${event.description}</p>
                    
                    <div class="mt-6 space-y-3">
                        ${!isRegistered && spotsLeft > 0 ? `
                            <button onclick="registerForEvent(${event.id}); closeModal('eventDetailsModal')" 
                                class="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition">
                                <i class="fas fa-user-plus mr-2"></i> Register Now
                            </button>` : ''}
                        
                        ${isRegistered ? `
                            <button onclick="openFeedbackModal(${event.id})" 
                                class="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition">
                                <i class="fas fa-star mr-2"></i> Rate This Event
                            </button>` : ''}
                            
                        <button onclick="closeModal('eventDetailsModal')" 
                            class="w-full bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition">
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
}

function registerForEvent(eventId) {
    const event = getEventById(eventId);
    if (!event) return;
    
    if (event.registered.includes(currentUser)) {
        showNotification('You are already registered for this event!', 'info');
        return;
    }
    
    if (event.registered.length >= event.maxParticipants) {
        showNotification('This event is already full!', 'error');
        return;
    }
    
    event.registered.push(currentUser);
    saveEvents();
    displayEvents();
    updateStats();
    showNotification('Successfully registered for the event!', 'success');
}

function openFeedbackModal(eventId) {
    const event = getEventById(eventId);
    if (!event) return;
    
    feedbackEventId = eventId;
    selectedRating = 0;
    
    const modal = document.getElementById('feedbackModal');
    modal.innerHTML = `
        <div class="bg-white rounded-xl p-6 w-full max-w-md">
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-xl font-bold text-gray-800">Rate This Event</h2>
                <button onclick="closeModal('feedbackModal')" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-times text-2xl"></i>
                </button>
            </div>
            
            <div class="text-center mb-6">
                <div class="flex justify-center space-x-2 text-3xl mb-4" id="starRating">
                    ${[1, 2, 3, 4, 5].map(star => 
                        `<i class="far fa-star cursor-pointer text-yellow-400 hover:text-yellow-500" 
                            data-rating="${star}" 
                            onmouseover="highlightStars(${star})" 
                            onmouseout="resetStars()"
                            onclick="selectRating(${star})"></i>`
                    ).join('')}
                </div>
                <p class="text-gray-600">Select your rating (1-5 stars)</p>
            </div>
            
            <div class="mb-4">
                <label class="block text-sm font-medium text-gray-700 mb-2">Your Feedback</label>
                <textarea id="feedbackText" rows="3" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent" placeholder="Share your experience..."></textarea>
            </div>
            
            <button onclick="submitFeedback()" class="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
                Submit Feedback
            </button>
        </div>
    `;
    
    modal.classList.remove('hidden');
}

function highlightStars(count) {
    const stars = document.querySelectorAll('#starRating .fa-star');
    stars.forEach((star, index) => {
        star.className = index < count ? 'fas fa-star' : 'far fa-star';
        star.className += ' text-yellow-400 cursor-pointer';
    });
}

function resetStars() {
    const stars = document.querySelectorAll('#starRating .fa-star');
    stars.forEach((star, index) => {
        star.className = index < selectedRating ? 'fas fa-star' : 'far fa-star';
        star.className += ' text-yellow-400 cursor-pointer';
    });
}

function selectRating(rating) {
    selectedRating = rating;
}

function submitFeedback() {
    if (selectedRating === 0) {
        showNotification('Please select a rating', 'error');
        return;
    }
    
    const feedbackText = document.getElementById('feedbackText').value.trim();
    const event = getEventById(feedbackEventId);
    
    if (!event.feedback) {
        event.feedback = [];
    }
    
    event.feedback.push({
        user: currentUser,
        rating: selectedRating,
        comment: feedbackText,
        date: new Date().toISOString()
    });
    
    saveEvents();
    closeModal('feedbackModal');
    showNotification('Thank you for your feedback!', 'success');
    displayEvents();
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
    }
}

// Admin Functions
function displayAdminEvents() {
    const adminPanel = document.getElementById('adminPanel');
    adminPanel.innerHTML = `
        <div class="bg-white rounded-xl shadow-lg p-6">
            <div class="flex justify-between items-center mb-6">
                <h2 class="text-2xl font-bold text-gray-800">Event Management</h2>
                <button onclick="openEventModal()" class="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition">
                    <i class="fas fa-plus mr-2"></i>Add New Event
                </button>
            </div>
            
            <div class="overflow-x-auto">
                <table class="min-w-full bg-white">
                    <thead>
                        <tr class="bg-gray-100">
                            <th class="py-3 px-4 text-left">Event Name</th>
                            <th class="py-3 px-4 text-left">Date</th>
                            <th class="py-3 px-4 text-left">Registrations</th>
                            <th class="py-3 px-4 text-left">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${events.map(event => `
                            <tr class="border-t border-gray-200 hover:bg-gray-50">
                                <td class="py-3 px-4">${event.name}</td>
                                <td class="py-3 px-4">${formatDate(event.date)}</td>
                                <td class="py-3 px-4">${event.registered.length}/${event.maxParticipants}</td>
                                <td class="py-3 px-4 space-x-2">
                                    <button onclick="editEvent(${event.id})" class="text-blue-500 hover:text-blue-700">
                                        <i class="fas fa-edit"></i>
                                    </button>
                                    <button onclick="deleteEvent(${event.id})" class="text-red-500 hover:text-red-700">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function openEventModal(eventId = null) {
    const modal = document.getElementById('eventModal');
    let event = eventId ? getEventById(eventId) : null;
    editingEventId = eventId;
    
    modal.innerHTML = `
        <div class="bg-white rounded-xl p-6 w-full max-w-2xl">
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-xl font-bold text-gray-800">${eventId ? 'Edit' : 'Add New'} Event</h2>
                <button onclick="closeModal('eventModal')" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-times text-2xl"></i>
                </button>
            </div>
            
            <form id="eventForm" class="space-y-4">
                <div class="grid md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Event Name</label>
                        <input type="text" id="eventName" required 
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                            value="${event ? event.name : ''}">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select id="eventCategory" required 
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent">
                            <option value="" disabled ${!event ? 'selected' : ''}>Select a category</option>
                            <option value="Technical" ${event?.category === 'Technical' ? 'selected' : ''}>Technical</option>
                            <option value="Cultural" ${event?.category === 'Cultural' ? 'selected' : ''}>Cultural</option>
                            <option value="Workshop" ${event?.category === 'Workshop' ? 'selected' : ''}>Workshop</option>
                            <option value="Seminar" ${event?.category === 'Seminar' ? 'selected' : ''}>Seminar</option>
                            <option value="Sports" ${event?.category === 'Sports' ? 'selected' : ''}>Sports</option>
                        </select>
                    </div>
                </div>
                
                <div class="grid md:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Date</label>
                        <input type="date" id="eventDate" required 
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                            value="${event ? event.date : ''}">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Time</label>
                        <input type="time" id="eventTime" required 
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                            value="${event ? event.time : ''}">
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <input type="text" id="eventLocation" required 
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                        value="${event ? event.location : ''}">
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea id="eventDescription" rows="3" required
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent">${event ? event.description : ''}</textarea>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Maximum Participants</label>
                    <input type="number" id="eventMaxParticipants" min="1" required 
                        class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
                        value="${event ? event.maxParticipants : '50'}">
                </div>
                
                <div class="flex justify-end space-x-3 pt-4">
                    <button type="button" onclick="closeModal('eventModal')" 
                        class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100">
                        Cancel
                    </button>
                    <button type="submit" class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                        ${eventId ? 'Update' : 'Create'} Event
                    </button>
                </div>
            </form>
        </div>
    `;
    
    // Add form submission handler
    document.getElementById('eventForm').addEventListener('submit', handleEventSubmit);
    modal.classList.remove('hidden');
}

function handleEventSubmit(e) {
    e.preventDefault();
    
    const eventData = {
        name: document.getElementById('eventName').value,
        date: document.getElementById('eventDate').value,
        time: document.getElementById('eventTime').value,
        location: document.getElementById('eventLocation').value,
        description: document.getElementById('eventDescription').value,
        category: document.getElementById('eventCategory').value,
        maxParticipants: parseInt(document.getElementById('eventMaxParticipants').value),
        registered: [],
        feedback: []
    };
    
    if (editingEventId) {
        // Update existing event
        const index = events.findIndex(e => e.id === editingEventId);
        if (index !== -1) {
            // Preserve registrations and feedback
            eventData.registered = events[index].registered || [];
            eventData.feedback = events[index].feedback || [];
            events[index] = { ...events[index], ...eventData };
            showNotification('Event updated successfully!', 'success');
        }
    } else {
        // Add new event
        eventData.id = events.length > 0 ? Math.max(...events.map(e => e.id)) + 1 : 1;
        events.push(eventData);
        showNotification('Event created successfully!', 'success');
    }
    
    saveEvents();
    closeModal('eventModal');
    
    if (currentRole === 'admin') {
        displayAdminEvents();
    } else {
        displayEvents();
    }
    
    updateStats();
}

function editEvent(eventId) {
    openEventModal(eventId);
}

function deleteEvent(eventId) {
    if (!confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
        return;
    }
    
    events = events.filter(event => event.id !== eventId);
    saveEvents();
    displayAdminEvents();
    updateStats();
    showNotification('Event deleted successfully!', 'success');
}

// My Registrations
function displayMyRegistrations() {
    const myRegistrations = events.filter(event => event.registered.includes(currentUser));
    const container = document.getElementById('myRegistrations');
    
    if (myRegistrations.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12">
                <i class="fas fa-calendar-times text-5xl text-gray-300 mb-4"></i>
                <h3 class="text-xl font-medium text-gray-600">No registered events</h3>
                <p class="text-gray-500 mt-2">You haven't registered for any events yet.</p>
                <button onclick="showHome()" class="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
                    Browse Events
                </button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = `
        <div class="bg-white rounded-xl shadow-lg p-6">
            <h2 class="text-2xl font-bold text-gray-800 mb-6">My Registered Events</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${myRegistrations.map(event => {
                    const eventDate = new Date(event.date);
                    const isPastEvent = eventDate < new Date();
                    
                    return `
                        <div class="border rounded-lg overflow-hidden hover:shadow-md transition">
                            <div class="p-5">
                                <div class="flex justify-between items-start mb-3">
                                    <h3 class="text-lg font-semibold text-gray-800">${event.name}</h3>
                                    <span class="px-2 py-1 text-xs rounded-full ${isPastEvent ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}">
                                        ${isPastEvent ? 'Completed' : 'Upcoming'}
                                    </span>
                                </div>
                                
                                <div class="space-y-2 text-sm text-gray-600 mb-4">
                                    <p><i class="far fa-calendar-alt mr-2 w-4"></i> ${formatDate(event.date)}</p>
                                    <p><i class="far fa-clock mr-2 w-4"></i> ${event.time}</p>
                                    <p><i class="fas fa-map-marker-alt mr-2 w-4"></i> ${event.location}</p>
                                </div>
                                
                                <div class="flex justify-between items-center">
                                    <button onclick="viewEventDetails(${event.id})" class="text-sm text-blue-600 hover:text-blue-800">
                                        View Details
                                    </button>
                                    ${isPastEvent && (!event.feedback || !event.feedback.some(f => f.user === currentUser)) ? `
                                        <button onclick="openFeedbackModal(${event.id})" class="text-sm text-yellow-600 hover:text-yellow-800">
                                            <i class="fas fa-star"></i> Rate Event
                                        </button>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

// Search and Filter Functions
function filterEvents() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const dateFilter = document.getElementById('dateFilter').value;
    
    let filtered = [...events];
    
    if (searchTerm) {
        filtered = filtered.filter(event => 
            event.name.toLowerCase().includes(searchTerm) ||
            event.description.toLowerCase().includes(searchTerm) ||
            event.category.toLowerCase().includes(searchTerm)
        );
    }
    
    if (dateFilter) {
        filtered = filtered.filter(event => event.date === dateFilter);
    }
    
    displayEvents(filtered);
}

function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('dateFilter').value = '';
    displayEvents();
}

function sortEvents(criteria) {
    const sortedEvents = [...events];
    
    if (criteria === 'date') {
        sortedEvents.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (criteria === 'name') {
        sortedEvents.sort((a, b) => a.name.localeCompare(b.name));
    }
    
    displayEvents(sortedEvents);
}

// Add animation for modal backdrop
const style = document.createElement('style');
style.textContent = `
@keyframes slideOutRight {
    to { transform: translateX(120%); opacity: 0; }
}

.modal-backdrop {
    animation: fadeIn 0.2s ease-in-out;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}
`;
document.head.appendChild(style);