// State Management (Session & Data Persistence)
const STATE_KEYS = {
    ATTENDEES: 'eventease_attendees',
    EVENT_DETAILS: 'eventease_details',
    SESSION: 'eventease_session'
};

const defaultEvent = {
    title: "Global Tech Innovators Summit 2026",
    date: "2026-10-15",
    desc: "Join thousands of developers, researchers, and tech pioneers as we discuss AI, Quantum Computing, and the future of web architectures. Features interactive workshops and networking sessions.",
    banner: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800"
};

const defaultAttendees = [
    { id: 1, name: "Alice Vance", email: "alice@example.com", tickets: 2, present: true },
    { id: 2, name: "Bob Miller", email: "bob@example.com", tickets: 1, present: false },
    { id: 3, name: "Charlie Green", email: "charlie@example.com", tickets: 3, present: true }
];

let appState = {
    event: JSON.parse(localStorage.getItem(STATE_KEYS.EVENT_DETAILS)) || { ...defaultEvent },
    attendees: JSON.parse(localStorage.getItem(STATE_KEYS.ATTENDEES)) || [ ...defaultAttendees ],
    session: JSON.parse(localStorage.getItem(STATE_KEYS.SESSION)) || { user: "Admin Mode" }
};

function saveState() {
    localStorage.setItem(STATE_KEYS.EVENT_DETAILS, JSON.stringify(appState.event));
    localStorage.setItem(STATE_KEYS.ATTENDEES, JSON.stringify(appState.attendees));
    localStorage.setItem(STATE_KEYS.SESSION, JSON.stringify(appState.session));
}

// Helper: Format Date
function formatDate(dateStr) {
    if (!dateStr) return "";
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('en-US', options);
}

// ----------------------------------------------------
// 1. Dynamic Two-Way Data Binding Implementation
// ----------------------------------------------------
const inputs = {
    title: document.getElementById('event-title-input'),
    date: document.getElementById('event-date-input'),
    desc: document.getElementById('event-desc-input'),
    banner: document.getElementById('event-banner-input')
};

const previews = {
    title: document.getElementById('event-preview-title'),
    date: document.getElementById('event-preview-date'),
    desc: document.getElementById('event-preview-desc'),
    banner: document.getElementById('event-preview-banner')
};

// Initialize form inputs with current state values
function initDataBinding() {
    inputs.title.value = appState.event.title;
    inputs.date.value = appState.event.date;
    inputs.desc.value = appState.event.desc;
    inputs.banner.value = appState.event.banner;

    updateCardPreview();

    // Attach listeners to input elements for real-time (two-way) binding
    Object.keys(inputs).forEach(key => {
        inputs[key].addEventListener('input', (e) => {
            appState.event[key] = e.target.value;
            updateCardPreview();
            saveState();
        });
    });
}

function updateCardPreview() {
    previews.title.textContent = appState.event.title || "Untitled Event";
    previews.date.textContent = formatDate(appState.event.date) || "No date set";
    previews.desc.textContent = appState.event.desc || "No description provided.";
    if (appState.event.banner) {
        previews.banner.style.backgroundImage = `url('${appState.event.banner}')`;
    } else {
        previews.banner.style.backgroundImage = `url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800')`;
    }

    // Sync title across other elements in the app
    const registerLabel = document.getElementById('register-event-name');
    if (registerLabel) registerLabel.textContent = appState.event.title || "Selected Event";
}

// ----------------------------------------------------
// 2. Hash-based Routing Engine with Navigation
// ----------------------------------------------------
const routes = {
    '#dashboard': 'view-dashboard',
    '#register': 'view-register',
    '#attendance': 'view-attendance'
};

function router() {
    const hash = window.location.hash || '#dashboard';
    const targetViewId = routes[hash];
    
    // Hide all views first
    document.querySelectorAll('.view').forEach(view => {
        view.classList.add('hidden');
    });

    // Update navbar active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === hash) {
            link.classList.add('active');
        }
    });

    if (targetViewId) {
        const targetView = document.getElementById(targetViewId);
        if (targetView) {
            targetView.classList.remove('hidden');
        } else {
            show404();
        }
    } else {
        show404();
    }
}

function show404() {
    document.getElementById('view-404').classList.remove('hidden');
}

// Listen for routing changes
window.addEventListener('hashchange', router);
window.addEventListener('load', () => {
    initDataBinding();
    renderSession();
    renderAttendance();
    router();
});

// ----------------------------------------------------
// 3. User Session State Management
// ----------------------------------------------------
function renderSession() {
    const sessionContainer = document.getElementById('session-container');
    if (!sessionContainer) return;

    if (appState.session && appState.session.user) {
        sessionContainer.innerHTML = `
            <span class="user-badge">👤 ${appState.session.user}</span>
            <button class="btn btn-secondary btn-sm" id="btn-logout">Logout</button>
        `;
        document.getElementById('btn-logout').addEventListener('click', () => {
            appState.session = null;
            saveState();
            renderSession();
        });
    } else {
        sessionContainer.innerHTML = `
            <button class="btn btn-primary btn-sm" id="btn-login">Login as Admin</button>
        `;
        document.getElementById('btn-login').addEventListener('click', () => {
            appState.session = { user: "Administrator" };
            saveState();
            renderSession();
        });
    }
}

// ----------------------------------------------------
// 4. Registration Form & Input Validation Engine
// ----------------------------------------------------
const regForm = document.getElementById('registration-form');
const errs = {
    name: document.getElementById('err-name'),
    email: document.getElementById('err-email'),
    tickets: document.getElementById('err-tickets')
};

if (regForm) {
    regForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameVal = document.getElementById('reg-name').value.trim();
        const emailVal = document.getElementById('reg-email').value.trim();
        const ticketsVal = parseInt(document.getElementById('reg-tickets').value);
        
        let isValid = true;
        
        // Reset Error Messages
        Object.keys(errs).forEach(key => errs[key].textContent = "");

        // Name Validation
        if (!nameVal) {
            errs.name.textContent = "Full name is required.";
            isValid = false;
        } else if (nameVal.length < 3) {
            errs.name.textContent = "Name must be at least 3 characters long.";
            isValid = false;
        }

        // Email Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailVal) {
            errs.email.textContent = "Email address is required.";
            isValid = false;
        } else if (!emailRegex.test(emailVal)) {
            errs.email.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        // Tickets Validation
        if (isNaN(ticketsVal) || ticketsVal < 1 || ticketsVal > 5) {
            errs.tickets.textContent = "You can only book between 1 and 5 tickets.";
            isValid = false;
        }

        // Processing Valid Form Submission
        if (isValid) {
            const newAttendee = {
                id: Date.now(),
                name: nameVal,
                email: emailVal,
                tickets: ticketsVal,
                present: false
            };

            appState.attendees.push(newAttendee);
            saveState();
            
            // Clear inputs
            regForm.reset();

            // Render attendance & redirect to attendance panel
            renderAttendance();
            window.location.hash = '#attendance';
        }
    });
}

// ----------------------------------------------------
// 5. Attendance Management & Dashboard Stats
// ----------------------------------------------------
function renderAttendance() {
    const listBody = document.getElementById('attendee-list-body');
    if (!listBody) return;

    listBody.innerHTML = "";

    appState.attendees.forEach(attendee => {
        const row = document.createElement('tr');
        
        const statusClass = attendee.present ? 'status-present' : 'status-absent';
        const statusText = attendee.present ? 'Checked In' : 'Absent';
        
        row.innerHTML = `
            <td><strong>${escapeHTML(attendee.name)}</strong></td>
            <td>${escapeHTML(attendee.email)}</td>
            <td>${attendee.tickets}</td>
            <td><span class="status-pill ${statusClass}">${statusText}</span></td>
            <td>
                <button class="btn btn-secondary btn-sm" onclick="toggleCheckIn(${attendee.id})">
                    ${attendee.present ? 'Check Out' : 'Check In'}
                </button>
                <button class="btn btn-secondary btn-sm btn-danger" onclick="deleteAttendee(${attendee.id})" style="background-color: rgba(239, 68, 68, 0.15); color: #ef4444; border: none; margin-left: 0.5rem;">
                    Delete
                </button>
            </td>
        `;
        listBody.appendChild(row);
    });

    updateStats();
}

function updateStats() {
    const totalRegistered = appState.attendees.length;
    const presentCount = appState.attendees.filter(a => a.present).length;
    const rate = totalRegistered > 0 ? Math.round((presentCount / totalRegistered) * 100) : 0;

    document.getElementById('stat-registered').textContent = totalRegistered;
    document.getElementById('stat-present').textContent = presentCount;
    
    document.getElementById('stat-rate').textContent = `${rate}%`;
    document.getElementById('progress-fill').style.width = `${rate}%`;
}

// Toggle present status
window.toggleCheckIn = function(id) {
    appState.attendees = appState.attendees.map(a => {
        if (a.id === id) {
            return { ...a, present: !a.present };
        }
        return a;
    });
    saveState();
    renderAttendance();
};

// Delete Attendee
window.deleteAttendee = function(id) {
    appState.attendees = appState.attendees.filter(a => a.id !== id);
    saveState();
    renderAttendance();
};

// Mock Attendee Generator
const mockBtn = document.getElementById('btn-add-mock');
if (mockBtn) {
    mockBtn.addEventListener('click', () => {
        const mockNames = ["David Miller", "Emma Watson", "Frank Lampard", "Grace Hopper", "Henry Ford"];
        const mockEmails = ["david@example.com", "emma@example.com", "frank@example.com", "grace@example.com", "henry@example.com"];
        const randomIndex = Math.floor(Math.random() * mockNames.length);

        const newAttendee = {
            id: Date.now(),
            name: mockNames[randomIndex],
            email: mockEmails[randomIndex],
            tickets: Math.floor(Math.random() * 3) + 1,
            present: false
        };

        appState.attendees.push(newAttendee);
        saveState();
        renderAttendance();
    });
}

// Helper: Escape HTML strings to prevent XSS
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}
