// Theme Utility Functions
import { APP_CONFIG } from '../constants/index.js';
import { THEME } from '../constants/themeConstants.js';

/**
 * Get stored theme from localStorage
 * @returns {string|null} The stored theme or null if not set
 */
export const getStoredTheme = () => {
    try {
        return localStorage.getItem(APP_CONFIG.STORAGE_KEYS.THEME);
    } catch (error) {
        console.error('Error reading theme from localStorage:', error);
        return null;
    }
};

/**
 * Store theme in localStorage
 * @param {string} theme - The theme to store ('light' or 'dark')
 */
export const storeTheme = (theme) => {
    try {
        localStorage.setItem(APP_CONFIG.STORAGE_KEYS.THEME, theme);
    } catch (error) {
        console.error('Error storing theme in localStorage:', error);
    }
};

/**
 * Apply theme to document
 * @param {string} theme - The theme to apply ('light' or 'dark')
 */
export const applyTheme = (theme) => {
    if (theme === THEME.DARK || theme === THEME.LIGHT) {
        document.documentElement.setAttribute('data-theme', theme);
    } else {
        // Default to light if invalid theme
        document.documentElement.setAttribute('data-theme', THEME.LIGHT);
    }
};

/**
 * Get system preference (prefers-color-scheme)
 * @returns {string} 'light' or 'dark'
 */
export const getSystemPreference = () => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return THEME.DARK;
    }
    return THEME.LIGHT;
};

/**
 * Initialize theme on page load (prevents FOUC)
 * Should be called inline in <head> before page renders
 */
export const initTheme = () => {
    const storedTheme = getStoredTheme();
    const theme = storedTheme || getSystemPreference();
    applyTheme(theme);
    return theme;
};

/**
 * Toggle between light and dark theme
 * @param {string} currentTheme - The current theme
 * @returns {string} The new theme
 */
export const toggleTheme = (currentTheme) => {
    const newTheme = currentTheme === THEME.LIGHT ? THEME.DARK : THEME.LIGHT;
    applyTheme(newTheme);
    storeTheme(newTheme);
    return newTheme;
};

