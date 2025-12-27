// Navigation Management Module
import { SELECTORS } from '../constants/index.js';
import { $ } from '../utils/dom.js';

class NavigationManager {
    constructor() {
        this.init();
    }

    init = () => {
        this.setupMobileToggle();
        this.setActiveNavLink();
    }

    setupMobileToggle = () => {
        const navToggle = $(SELECTORS.NAV_TOGGLE);
        const navMenu = $(SELECTORS.NAV_MENU);
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });

            // Close menu when clicking on a link
            const navLinks = navMenu.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                });
            });
        }
    }

    setActiveNavLink = () => {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    }
}

export default new NavigationManager();
