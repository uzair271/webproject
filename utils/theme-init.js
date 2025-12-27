// Inline theme initialization script (to be included in <head>)
// This prevents flash of unstyled content (FOUC)
(function() {
    const THEME_KEY = 'webapp_theme';
    const THEME_LIGHT = 'light';
    const THEME_DARK = 'dark';
    
    try {
        const storedTheme = localStorage.getItem(THEME_KEY);
        const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = storedTheme || (systemPrefersDark ? THEME_DARK : THEME_LIGHT);
        
        document.documentElement.setAttribute('data-theme', theme);
    } catch (error) {
        // Fallback to light theme if there's an error
        document.documentElement.setAttribute('data-theme', THEME_LIGHT);
    }
})();

