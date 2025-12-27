// Form Handling Module
import { SELECTORS, MESSAGES } from '../constants/index.js';
import { $, showNotification } from '../utils/dom.js';
import { validateForm, sanitizeInput } from '../utils/validation.js';
import storage from '../database/storage.js';

class FormManager {
    constructor() {
        this.init();
    }

    init = () => {
        this.setupContactForm();
        this.setupSignInForm();
        this.setupSignUpForm();
    }

    setupContactForm = () => {
        const form = $(SELECTORS.CONTACT_FORM);
        if (form) {
            form.addEventListener('submit', (e) => this.handleContactSubmit(e));
        }
    }

    setupSignInForm = () => {
        const form = $(SELECTORS.SIGN_IN_FORM);
        if (form) {
            form.addEventListener('submit', (e) => this.handleSignInSubmit(e));
        }
    }

    setupSignUpForm = () => {
        const form = $(SELECTORS.SIGN_UP_FORM);
        if (form) {
            form.addEventListener('submit', (e) => this.handleSignUpSubmit(e));
        }
    }

    handleContactSubmit = (e) => {
        e.preventDefault();
        
        const name = sanitizeInput(document.getElementById('contactName').value);
        const email = sanitizeInput(document.getElementById('contactEmail').value);
        const subject = sanitizeInput(document.getElementById('contactSubject').value);
        const message = sanitizeInput(document.getElementById('contactMessage').value);

        // In a real app, this would send to a server
        console.log('Contact form submitted:', { name, email, subject, message });
        
        showNotification(MESSAGES.CONTACT_SENT);
        e.target.reset();
    }

    handleSignInSubmit = (e) => {
        e.preventDefault();
        
        const email = sanitizeInput(document.getElementById('signInEmail').value);
        const password = document.getElementById('signInPassword').value;

        const validation = validateForm({ email, password });
        if (!validation.isValid) {
            showNotification(Object.values(validation.errors)[0], 'error');
            return;
        }

        const user = storage.getUserByEmail(email);
        if (user && user.password === password) {
            showNotification(MESSAGES.SIGN_IN_SUCCESS);
            // In a real app, you'd set a session/token here
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } else {
            showNotification('Invalid email or password', 'error');
        }
    }

    handleSignUpSubmit = (e) => {
        e.preventDefault();
        
        const name = sanitizeInput(document.getElementById('signUpName').value);
        const email = sanitizeInput(document.getElementById('signUpEmail').value);
        const password = document.getElementById('signUpPassword').value;
        const confirmPassword = document.getElementById('signUpConfirmPassword').value;

        const validation = validateForm({ email, password, confirmPassword });
        if (!validation.isValid) {
            showNotification(Object.values(validation.errors)[0], 'error');
            return;
        }

        // Check if user already exists
        if (storage.getUserByEmail(email)) {
            showNotification('Email already registered', 'error');
            return;
        }

        // Create new user
        storage.addUser({ name, email, password });
        showNotification(MESSAGES.SIGN_UP_SUCCESS);
        
        // Redirect to sign in
        setTimeout(() => {
            window.location.href = 'signin.html';
        }, 1000);
    }
}

export default new FormManager();
