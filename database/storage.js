// Database/Storage Module
import { APP_CONFIG } from '../constants/index.js';

class Storage {
    constructor() {
        this.storageKey = APP_CONFIG.STORAGE_KEYS.DATA;
        this.usersKey = APP_CONFIG.STORAGE_KEYS.USERS;
    }

    // Initialize with sample data if empty
    init() {
        if (!this.getAllItems().length) {
            const now = new Date();
            const sampleData = [
                { 
                    id: 1, 
                    name: 'Premium Laptop', 
                    email: 'laptop@example.com',
                    category: 'Electronics',
                    price: 1299.99,
                    rating: 4.8,
                    createdDate: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString() // 5 days ago
                },
                { 
                    id: 2, 
                    name: 'Wireless Headphones', 
                    email: 'headphones@example.com',
                    category: 'Electronics',
                    price: 199.99,
                    rating: 4.5,
                    createdDate: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString() // 3 days ago
                },
                { 
                    id: 3, 
                    name: 'Running Shoes', 
                    email: 'shoes@example.com',
                    category: 'Sports',
                    price: 89.99,
                    rating: 4.7,
                    createdDate: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString() // 1 day ago
                },
                { 
                    id: 4, 
                    name: 'Coffee Maker', 
                    email: 'coffee@example.com',
                    category: 'Home & Kitchen',
                    price: 149.99,
                    rating: 4.3,
                    createdDate: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days ago
                },
                { 
                    id: 5, 
                    name: 'Smart Watch', 
                    email: 'watch@example.com',
                    category: 'Electronics',
                    price: 299.99,
                    rating: 4.9,
                    createdDate: new Date().toISOString() // Today
                }
            ];
            this.saveAll(sampleData);
        }
    }

    // CRUD Operations for Items
    getAllItems() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : [];
    }

    getItemById(id) {
        const items = this.getAllItems();
        return items.find(item => item.id === parseInt(id));
    }

    addItem(item) {
        const items = this.getAllItems();
        const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
        const newItem = { ...item, id: newId };
        items.push(newItem);
        this.saveAll(items);
        return newItem;
    }

    updateItem(id, updatedItem) {
        const items = this.getAllItems();
        const index = items.findIndex(item => item.id === parseInt(id));
        if (index !== -1) {
            items[index] = { ...items[index], ...updatedItem, id: parseInt(id) };
            this.saveAll(items);
            return items[index];
        }
        return null;
    }

    deleteItem(id) {
        const items = this.getAllItems();
        const filteredItems = items.filter(item => item.id !== parseInt(id));
        this.saveAll(filteredItems);
        return filteredItems;
    }

    saveAll(items) {
        localStorage.setItem(this.storageKey, JSON.stringify(items));
    }

    // Search/Filter Operations
    searchItems(query) {
        const items = this.getAllItems();
        if (!query) return items;
        
        const lowerQuery = query.toLowerCase();
        return items.filter(item => 
            item.name.toLowerCase().includes(lowerQuery) ||
            item.email.toLowerCase().includes(lowerQuery)
        );
    }

    // User Management
    getAllUsers() {
        const data = localStorage.getItem(this.usersKey);
        return data ? JSON.parse(data) : [];
    }

    addUser(user) {
        const users = this.getAllUsers();
        const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
        const newUser = { ...user, id: newId };
        users.push(newUser);
        localStorage.setItem(this.usersKey, JSON.stringify(users));
        return newUser;
    }

    getUserByEmail(email) {
        const users = this.getAllUsers();
        return users.find(user => user.email === email);
    }
}

export default new Storage();

