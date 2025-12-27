// Theme Management Module
import { APP_CONFIG } from '../constants/index.js';
import { THEME, THEME_SELECTORS } from '../constants/themeConstants.js';
import { $ } from '../utils/dom.js';
import { getStoredTheme, storeTheme, applyTheme as applyThemeUtil, toggleTheme as toggleThemeUtil } from '../utils/themeUtils.js';

class ThemeManager {
    constructor() {
        this.currentTheme = getStoredTheme() || THEME.LIGHT;
        this.init();
    }

    init = () => {
        // Theme is already applied by inline script, just sync the state
        const currentDataTheme = document.documentElement.getAttribute('data-theme');
        if (currentDataTheme) {
            this.currentTheme = currentDataTheme;
        } else {
            this.applyTheme(this.currentTheme);
        }
        this.updateToggleIcon();
        this.setupToggle();
    }

    applyTheme = (theme) => {
        applyThemeUtil(theme);
        this.currentTheme = theme;
        storeTheme(theme);
        this.updateToggleIcon();
    }

    toggleTheme = () => {
        const newTheme = toggleThemeUtil(this.currentTheme);
        this.currentTheme = newTheme;
        this.updateToggleIcon();
    }

    updateToggleIcon = () => {
        const toggle = $(THEME_SELECTORS.THEME_TOGGLE);
        if (toggle) {
            const icon = toggle.querySelector('.theme-icon');
            if (icon) {
                // Update icon based on current theme
                icon.textContent = this.currentTheme === THEME.LIGHT ? '🌙' : '☀️';
                // Update aria-label for accessibility
                toggle.setAttribute('aria-label', 
                    this.currentTheme === THEME.LIGHT 
                        ? 'Switch to dark mode' 
                        : 'Switch to light mode'
                );
            }
        }
    }

    setupToggle = () => {
        const toggle = $(THEME_SELECTORS.THEME_TOGGLE);
        if (toggle) {
            toggle.addEventListener('click', () => this.toggleTheme());
        }
    }
}

export default new ThemeManager();
