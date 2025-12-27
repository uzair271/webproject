// Application Constants
export const APP_CONFIG = {
    APP_NAME: 'WebApp',
    VERSION: '1.0.0',
    STORAGE_KEYS: {
        THEME: 'webapp_theme',
        DATA: 'webapp_data',
        USERS: 'webapp_users'
    }
};

export const SELECTORS = {
    THEME_TOGGLE: '#themeToggle',
    NAV_TOGGLE: '#navToggle',
    NAV_MENU: '#navMenu',
    SEARCH_INPUT: '#searchInput',
    DATA_TABLE_BODY: '#dataTableBody',
    CARDS_CONTAINER: '#cardsContainer',
    ITEM_MODAL: '#itemModal',
    ITEM_FORM: '#itemForm',
    ADD_ITEM_BTN: '#addItemBtn',
    CLOSE_MODAL: '#closeModal',
    CANCEL_BTN: '#cancelBtn',
    CONTACT_FORM: '#contactForm',
    SIGN_IN_FORM: '#signInForm',
    SIGN_UP_FORM: '#signUpForm',
    FILTER_CATEGORY: '#filterCategory',
    FILTER_PRICE_MIN: '#filterPriceMin',
    FILTER_PRICE_MAX: '#filterPriceMax',
    FILTER_RATING: '#filterRating',
    SORT_BY: '#sortBy',
    CLEAR_FILTERS: '#clearFilters'
};

export const CATEGORIES = [
    'All Categories',
    'Electronics',
    'Sports',
    'Home & Kitchen',
    'Fashion',
    'Books',
    'Other'
];

export const SORT_OPTIONS = {
    NONE: 'none',
    PRICE_LOW: 'price-low',
    PRICE_HIGH: 'price-high',
    RATING_HIGH: 'rating-high',
    RATING_LOW: 'rating-low',
    DATE_NEW: 'date-new',
    DATE_OLD: 'date-old',
    NAME_ASC: 'name-asc',
    NAME_DESC: 'name-desc'
};

export const MESSAGES = {
    ITEM_ADDED: 'Item added successfully!',
    ITEM_UPDATED: 'Item updated successfully!',
    ITEM_DELETED: 'Item deleted successfully!',
    CONTACT_SENT: 'Message sent successfully!',
    SIGN_IN_SUCCESS: 'Signed in successfully!',
    SIGN_UP_SUCCESS: 'Account created successfully!',
    ERROR: 'An error occurred. Please try again.',
    CONFIRM_DELETE: 'Are you sure you want to delete this item?'
};

