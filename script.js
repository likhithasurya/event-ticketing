// Event Ticketing System JavaScript - Registration Page

let tickets = JSON.parse(localStorage.getItem('tickets')) || [];

// Generate unique ticket ID
function generateTicketId() {
    return 'TKT-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// Show message
function showMessage(elementId, message, type) {
    const msgEl = document.getElementById(elementId);
    msgEl.textContent = message;
    msgEl.className = type;
}

// Registration form handler
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('register-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const event = document.getElementById('event').value;
        
        if (!name || !email || !event) {
            showMessage('register-message', 'Please fill all fields.', 'error');
            return;
        }
        
        const emailRegex = /^[\w\-.]+@([\w-]+\.)+[\w-]{2,4}$/;
        if (!emailRegex.test(email)) {
            showMessage('register-message', 'Please enter a valid email.', 'error');
            return;
        }
        
        const ticketId = generateTicketId();
        const ticketDate = new Date().toLocaleString();
        
        const ticket = {
            id: ticketId,
            name: name,
            email: email,
            event: event,
            date: ticketDate
        };
        
        tickets.push(ticket);
        localStorage.setItem('tickets', JSON.stringify(tickets));
        
        showMessage('register-message', 'Success! Redirecting to your ticket...', 'success');
        
        // Redirect to success page with ticket ID
        setTimeout(() => {
            window.location.href = 'success.html?ticketId=' + encodeURIComponent(ticketId);
        }, 1500);
        
        this.reset();
    });
});
