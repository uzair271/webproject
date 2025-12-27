// CRUD Operations Module
import { SELECTORS, MESSAGES, SORT_OPTIONS } from '../constants/index.js';
import { $, showModal, hideModal, showNotification } from '../utils/dom.js';
import { sanitizeInput } from '../utils/validation.js';
import storage from '../database/storage.js';

class CRUDManager {
    constructor() {
        this.currentEditId = null;
        this.itemsArray = []; // Array of objects for CRUD operations
        this.filteredArray = []; // Filtered and sorted array
        this.init();
    }

    init = () => {
        this.loadArrayFromStorage();
        this.setupEventListeners();
        // Initialize filteredArray with all items
        this.filteredArray = [...this.itemsArray];
        this.applyFiltersAndSort();
    }

    // Load array from storage
    loadArrayFromStorage = () => {
        this.itemsArray = storage.getAllItems();
        if (this.itemsArray.length === 0) {
            storage.init();
            this.itemsArray = storage.getAllItems();
        }
        // Ensure all items have required fields with defaults
        this.itemsArray = this.itemsArray.map(item => ({
            ...item,
            category: item.category || 'Other',
            price: item.price || 0,
            rating: item.rating || 0,
            createdDate: item.createdDate || new Date().toISOString()
        }));
        this.saveArrayToStorage();
    }

    // Save array to storage
    saveArrayToStorage = () => {
        storage.saveAll(this.itemsArray);
    }

    setupEventListeners = () => {
        const addBtn = $(SELECTORS.ADD_ITEM_BTN);
        const closeBtn = $(SELECTORS.CLOSE_MODAL);
        const cancelBtn = $(SELECTORS.CANCEL_BTN);
        const form = $(SELECTORS.ITEM_FORM);
        const modal = $(SELECTORS.ITEM_MODAL);

        if (addBtn) {
            addBtn.addEventListener('click', () => this.openAddModal());
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeModal());
        }

        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => this.closeModal());
        }

        if (form) {
            form.addEventListener('submit', (e) => this.handleSubmit(e));
        }

        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal();
                }
            });
        }

        // Search functionality
        const searchInput = $(SELECTORS.SEARCH_INPUT);
        if (searchInput) {
            searchInput.addEventListener('input', () => this.applyFiltersAndSort());
        }

        // Filter event listeners
        const filterCategory = $(SELECTORS.FILTER_CATEGORY);
        const filterPriceMin = $(SELECTORS.FILTER_PRICE_MIN);
        const filterPriceMax = $(SELECTORS.FILTER_PRICE_MAX);
        const filterRating = $(SELECTORS.FILTER_RATING);
        const sortBy = $(SELECTORS.SORT_BY);
        const clearFilters = $(SELECTORS.CLEAR_FILTERS);

        if (filterCategory) {
            filterCategory.addEventListener('change', () => this.applyFiltersAndSort());
        }
        if (filterPriceMin) {
            filterPriceMin.addEventListener('input', () => this.applyFiltersAndSort());
        }
        if (filterPriceMax) {
            filterPriceMax.addEventListener('input', () => this.applyFiltersAndSort());
        }
        if (filterRating) {
            filterRating.addEventListener('change', () => this.applyFiltersAndSort());
        }
        if (sortBy) {
            sortBy.addEventListener('change', () => this.applyFiltersAndSort());
        }
        if (clearFilters) {
            clearFilters.addEventListener('click', () => this.clearAllFilters());
        }

        // Quick filter buttons
        document.querySelectorAll('.quick-filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.applyQuickFilter(e.target.dataset.filter);
            });
        });
    }

    openAddModal = () => {
        this.currentEditId = null;
        const form = $(SELECTORS.ITEM_FORM);
        const modalTitle = document.getElementById('modalTitle');
        
        if (form) {
            form.reset();
            document.getElementById('itemId').value = '';
        }
        
        if (modalTitle) {
            modalTitle.textContent = 'Add New Item';
        }
        
        showModal(SELECTORS.ITEM_MODAL);
    }

    openEditModal = (id) => {
        const item = this.itemsArray.find(item => item.id === parseInt(id));
        if (!item) return;

        this.currentEditId = id;
        const form = $(SELECTORS.ITEM_FORM);
        const modalTitle = document.getElementById('modalTitle');
        
        if (form) {
            document.getElementById('itemId').value = item.id;
            document.getElementById('itemName').value = item.name;
            document.getElementById('itemEmail').value = item.email;
            document.getElementById('itemCategory').value = item.category || 'Other';
            document.getElementById('itemPrice').value = item.price || 0;
            document.getElementById('itemRating').value = item.rating || 0;
        }
        
        if (modalTitle) {
            modalTitle.textContent = 'Edit Item';
        }
        
        showModal(SELECTORS.ITEM_MODAL);
    }

    closeModal = () => {
        hideModal(SELECTORS.ITEM_MODAL);
        this.currentEditId = null;
        const form = $(SELECTORS.ITEM_FORM);
        if (form) {
            form.reset();
        }
    }

    handleSubmit = (e) => {
        e.preventDefault();
        
        const name = sanitizeInput(document.getElementById('itemName').value);
        const email = sanitizeInput(document.getElementById('itemEmail').value);
        const category = sanitizeInput(document.getElementById('itemCategory').value);
        const price = parseFloat(document.getElementById('itemPrice').value) || 0;
        const rating = parseFloat(document.getElementById('itemRating').value) || 0;

        if (this.currentEditId) {
            // Update using array methods
            const index = this.itemsArray.findIndex(item => item.id === parseInt(this.currentEditId));
            if (index !== -1) {
                this.itemsArray[index] = { 
                    ...this.itemsArray[index], 
                    name, 
                    email, 
                    category, 
                    price, 
                    rating 
                };
                this.saveArrayToStorage();
                showNotification(MESSAGES.ITEM_UPDATED);
            }
        } else {
            // Create using Array.push()
            const newId = this.itemsArray.length > 0 
                ? Math.max(...this.itemsArray.map(item => item.id)) + 1 
                : 1;
            const newItem = { 
                id: newId, 
                name, 
                email, 
                category, 
                price, 
                rating,
                createdDate: new Date().toISOString()
            };
            this.itemsArray.push(newItem); // Array.push() for Create operation
            this.saveArrayToStorage();
            showNotification(MESSAGES.ITEM_ADDED);
        }

        this.applyFiltersAndSort(); // Update DOM immediately
        this.closeModal();
    }

    handleDelete = (id) => {
        if (confirm(MESSAGES.CONFIRM_DELETE)) {
            // Delete using Array.filter()
            this.itemsArray = this.itemsArray.filter(item => item.id !== parseInt(id));
            this.saveArrayToStorage();
            showNotification(MESSAGES.ITEM_DELETED);
            this.applyFiltersAndSort(); // Update DOM immediately
        }
    }

    // Apply all filters and sorting using Array.filter() and Array.sort()
    applyFiltersAndSort = () => {
        let filtered = [...this.itemsArray]; // Start with all items

        // Search filter - using Array.filter()
        const searchInput = $(SELECTORS.SEARCH_INPUT);
        if (searchInput && searchInput.value.trim()) {
            const query = searchInput.value.toLowerCase();
            filtered = filtered.filter(item => 
                item.name.toLowerCase().includes(query) ||
                (item.email && item.email.toLowerCase().includes(query))
            );
        }

        // Category filter - using Array.filter()
        const filterCategory = $(SELECTORS.FILTER_CATEGORY);
        if (filterCategory && filterCategory.value !== 'all') {
            filtered = filtered.filter(item => item.category === filterCategory.value);
        }

        // Price range filter - using Array.filter()
        const filterPriceMin = $(SELECTORS.FILTER_PRICE_MIN);
        const filterPriceMax = $(SELECTORS.FILTER_PRICE_MAX);
        if (filterPriceMin && filterPriceMin.value) {
            filtered = filtered.filter(item => item.price >= parseFloat(filterPriceMin.value));
        }
        if (filterPriceMax && filterPriceMax.value) {
            filtered = filtered.filter(item => item.price <= parseFloat(filterPriceMax.value));
        }

        // Rating filter - using Array.filter()
        const filterRating = $(SELECTORS.FILTER_RATING);
        if (filterRating && filterRating.value !== '0') {
            const minRating = parseFloat(filterRating.value);
            filtered = filtered.filter(item => item.rating >= minRating);
        }

        // Sort - using Array.sort()
        const sortBy = $(SELECTORS.SORT_BY);
        if (sortBy && sortBy.value !== SORT_OPTIONS.NONE) {
            filtered = filtered.sort((a, b) => {
                switch (sortBy.value) {
                    case SORT_OPTIONS.PRICE_LOW:
                        return a.price - b.price;
                    case SORT_OPTIONS.PRICE_HIGH:
                        return b.price - a.price;
                    case SORT_OPTIONS.RATING_HIGH:
                        return b.rating - a.rating;
                    case SORT_OPTIONS.RATING_LOW:
                        return a.rating - b.rating;
                    case SORT_OPTIONS.DATE_NEW:
                        return new Date(b.createdDate) - new Date(a.createdDate);
                    case SORT_OPTIONS.DATE_OLD:
                        return new Date(a.createdDate) - new Date(b.createdDate);
                    case SORT_OPTIONS.NAME_ASC:
                        return a.name.localeCompare(b.name);
                    case SORT_OPTIONS.NAME_DESC:
                        return b.name.localeCompare(a.name);
                    default:
                        return 0;
                }
            });
        }

        this.filteredArray = filtered;
        this.renderCards();
    }

    // Quick filter functions
    applyQuickFilter = (filterType) => {
        const filterCategory = $(SELECTORS.FILTER_CATEGORY);
        const filterRating = $(SELECTORS.FILTER_RATING);
        const sortBy = $(SELECTORS.SORT_BY);

        // Reset all filters first
        this.clearAllFilters();

        switch (filterType) {
            case 'top-rated':
                if (filterRating) filterRating.value = '4.5';
                if (sortBy) sortBy.value = SORT_OPTIONS.RATING_HIGH;
                break;
            case 'recent':
                if (sortBy) sortBy.value = SORT_OPTIONS.DATE_NEW;
                break;
            case 'electronics':
                if (filterCategory) filterCategory.value = 'Electronics';
                break;
        }

        this.applyFiltersAndSort();
    }

    clearAllFilters = () => {
        const searchInput = $(SELECTORS.SEARCH_INPUT);
        const filterCategory = $(SELECTORS.FILTER_CATEGORY);
        const filterPriceMin = $(SELECTORS.FILTER_PRICE_MIN);
        const filterPriceMax = $(SELECTORS.FILTER_PRICE_MAX);
        const filterRating = $(SELECTORS.FILTER_RATING);
        const sortBy = $(SELECTORS.SORT_BY);

        if (searchInput) searchInput.value = '';
        if (filterCategory) filterCategory.value = 'all';
        if (filterPriceMin) filterPriceMin.value = '';
        if (filterPriceMax) filterPriceMax.value = '';
        if (filterRating) filterRating.value = '0';
        if (sortBy) sortBy.value = SORT_OPTIONS.NONE;

        this.applyFiltersAndSort();
    }

    // Render cards using Array.map() - Read operation
    renderCards = () => {
        const container = $(SELECTORS.CARDS_CONTAINER);
        const emptyState = $('#emptyState');
        
        if (!container) return;

        const items = this.filteredArray.length > 0 ? this.filteredArray : this.itemsArray;

        // Hide empty state if there are items
        if (emptyState) {
            emptyState.classList.toggle('hidden', items.length > 0);
        }

        // Use Array.map() to create card elements
        if (items.length === 0) {
            container.innerHTML = '';
            return;
        }

        // Read operation: Display all objects using Array.map()
        container.innerHTML = items.map(item => {
            const createdDate = new Date(item.createdDate);
            const formattedDate = createdDate.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
            });
            const stars = '⭐'.repeat(Math.floor(item.rating));

            return `
                <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300">
                    <div class="flex justify-between items-start mb-4">
                        <div class="flex-1">
                            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">${this.escapeHtml(item.name)}</h3>
                            <p class="text-gray-600 dark:text-gray-300 text-sm">ID: ${item.id}</p>
                        </div>
                        <span class="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-semibold rounded-full">
                            ${this.escapeHtml(item.category || 'Other')}
                        </span>
                    </div>
                    <div class="mb-4 space-y-2">
                        <p class="text-gray-700 dark:text-gray-200">
                            <span class="font-semibold">Email:</span> 
                            <span class="text-blue-600 dark:text-blue-400">${this.escapeHtml(item.email)}</span>
                        </p>
                        <p class="text-gray-700 dark:text-gray-200">
                            <span class="font-semibold">Price:</span> 
                            <span class="text-green-600 dark:text-green-400 font-bold">$${item.price.toFixed(2)}</span>
                        </p>
                        <p class="text-gray-700 dark:text-gray-200">
                            <span class="font-semibold">Rating:</span> 
                            <span class="text-yellow-500">${stars}</span>
                            <span class="text-gray-600 dark:text-gray-400">(${item.rating.toFixed(1)})</span>
                        </p>
                        <p class="text-gray-500 dark:text-gray-400 text-sm">
                            <span class="font-semibold">Added:</span> ${formattedDate}
                        </p>
                    </div>
                    <div class="flex gap-2 mt-4">
                        <button 
                            class="btn-edit flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200 font-medium" 
                            data-id="${item.id}">
                            Edit
                        </button>
                        <button 
                            class="btn-delete flex-1 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors duration-200 font-medium" 
                            data-id="${item.id}">
                            Delete
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        // Add event listeners to action buttons
        container.querySelectorAll('.btn-edit').forEach(btn => {
            btn.addEventListener('click', () => {
                this.openEditModal(btn.dataset.id);
            });
        });

        container.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', () => {
                this.handleDelete(btn.dataset.id);
            });
        });
    }

    // Escape HTML to prevent XSS
    escapeHtml = (text) => {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

export default new CRUDManager();
