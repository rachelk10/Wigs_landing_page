// Configuration - Replace with your Google Apps Script Web App URL
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwER2xqZkmKzA2hdpUy8Tw0Nac-3-MMUsrbkMwo_FXIGPk_1vLtMWBy8Rsw1ldXYn_pkw/exec';

// Initialize scroll animations
document.addEventListener('DOMContentLoaded', function() {
    // Scroll fade animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all scroll-fade elements
    document.querySelectorAll('.scroll-fade').forEach(el => {
        observer.observe(el);
    });
});

// Handle form submission
function handleSubmit(event, formLocation) {
    event.preventDefault();
    
    const form = event.target;
    const submitButton = form.querySelector('.btn-primary');
    const nameInput = form.querySelector('input[name="name"]');
    const emailInput = form.querySelector('input[name="email"]');
    
    // Get form values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    
    // Validate
    if (!name || !email) {
        showError(form, 'אנא מלאי את כל השדות');
        return false;
    }
    
    if (!isValidEmail(email)) {
        showError(form, 'אנא הזיני כתובת אימייל תקינה');
        emailInput.parentElement.classList.add('error');
        return false;
    }
    
    // Clear any previous errors
    clearErrors(form);
    
    // Show loading state
    submitButton.classList.add('loading');
    submitButton.disabled = true;
    
    // Prepare data for Google Sheets
    const formData = {
        name: name,
        email: email,
        timestamp: new Date().toISOString(),
        source: formLocation
    };
    
    // Send to Google Sheets
    sendToGoogleSheets(formData)
        .then(() => {
            // Success
            form.reset();
            submitButton.classList.remove('loading');
            submitButton.disabled = false;
            showSuccessModal();
            
            // Track conversion (if you have analytics)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'signup', {
                    'event_category': 'Newsletter',
                    'event_label': formLocation
                });
            }
        })
        .catch((error) => {
            // Error
            console.error('Submission error:', error);
            submitButton.classList.remove('loading');
            submitButton.disabled = false;
            showError(form, 'משהו השתבש. אנא נסי שוב.');
        });
    
    return false;
}

// Send data to Google Sheets
function sendToGoogleSheets(data) {
    return fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Required for Google Apps Script
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        // Note: With 'no-cors', we can't read the response
        // But if no error is thrown, we assume success
        return Promise.resolve();
    })
    .catch(error => {
        return Promise.reject(error);
    });
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show error message
function showError(form, message) {
    // Remove any existing error messages
    const existingError = form.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Create error message element
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.cssText = 'color: #E74C3C; font-size: 0.9rem; margin-top: 0.5rem; text-align: center;';
    errorDiv.textContent = message;
    
    // Insert after submit button
    const submitButton = form.querySelector('.btn-primary');
    submitButton.parentNode.insertBefore(errorDiv, submitButton.nextSibling);
    
    // Remove after 5 seconds
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

// Clear errors
function clearErrors(form) {
    form.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('error');
    });
    form.querySelectorAll('.error-message').forEach(msg => {
        msg.remove();
    });
}

// Show success modal
function showSuccessModal() {
    const modal = document.getElementById('success-modal');
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    
    // Focus on close button for accessibility
    setTimeout(() => {
        const closeButton = modal.querySelector('button');
        if (closeButton) closeButton.focus();
    }, 100);
}

// Close modal
function closeModal() {
    const modal = document.getElementById('success-modal');
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    const modal = document.getElementById('success-modal');
    if (event.target === modal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modal = document.getElementById('success-modal');
        if (modal.classList.contains('show')) {
            closeModal();
        }
    }
});
