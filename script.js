// Create floating elements
function createFloatingElements() {
    const container = document.getElementById('floatingElements');
    const elementCount = 15;
    
    for (let i = 0; i < elementCount; i++) {
        const element = document.createElement('div');
        element.classList.add('floating-element');
        
        // Random size between 20px and 100px
        const size = Math.random() * 80 + 20;
        element.style.width = `${size}px`;
        element.style.height = `${size}px`;
        
        // Random position
        element.style.left = `${Math.random() * 100}%`;
        element.style.top = `${Math.random() * 100}%`;
        
        // Random animation duration between 10s and 25s
        const duration = Math.random() * 15 + 10;
        element.style.animationDuration = `${duration}s`;
        
        // Random animation delay
        const delay = Math.random() * 5;
        element.style.animationDelay = `${delay}s`;
        
        container.appendChild(element);
    }
}

// Countdown timer
function updateCountdown() {
    // Set your launch date here (YYYY, MM-1, DD)
    const launchDate = new Date(2025,10,25).getTime();
    const now = new Date().getTime();
    const timeLeft = launchDate - now;
    
    if (timeLeft < 0) {
        // Launch date has passed
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }
    
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    createFloatingElements();
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    // Email notification
    document.querySelector('.notify-button').addEventListener('click', function() {
        const email = document.querySelector('.notify-input').value;
        if (email && validateEmail(email)) {
            alert(`Thank you! We'll notify you at ${email} when we launch.`);
            document.querySelector('.notify-input').value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
    
    // Allow Enter key to submit the form
    document.querySelector('.notify-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            document.querySelector('.notify-button').click();
        }
    });
});