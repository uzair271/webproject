// Main Application Entry Point
import themeManager from './theme.js';
import navigationManager from './navigation.js';
import formManager from './forms.js';

// Initialize all modules when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // All managers are initialized automatically through their constructors
    console.log('WebApp initialized successfully');
    
    // Initialize home page manager only on home page
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/')) {
        import('./pages/home/home.js').then(module => {
            // Home page manager is auto-initialized
            console.log('Home page initialized');
        });
    }
});

