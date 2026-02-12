// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Authentication API Service
 */
export const authAPI = {
    /**
     * Login user
     */
    login: async (username, lastName, password) => {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, lastName, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Login failed');
        }

        // Store token and user data
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        return data;
    },

    /**
     * Register new user
     */
    register: async (username, lastName, password, email = null) => {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, lastName, password, email })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Registration failed');
        }

        // Store token and user data
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));

        return data;
    },

    /**
     * Get current user profile
     */
    getProfile: async () => {
        const token = localStorage.getItem('token');

        if (!token) {
            throw new Error('No authentication token found');
        }

        const response = await fetch(`${API_BASE_URL}/auth/profile`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to get profile');
        }

        return data;
    },

    /**
     * Logout user
     */
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },

    /**
     * Check if user is authenticated
     */
    isAuthenticated: () => {
        return !!localStorage.getItem('token');
    },

    /**
     * Get stored user data
     */
    getUser: () => {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    }
};

/**
 * Prospects API Service
 */
export const prospectsAPI = {
    getAll: async () => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/prospects`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return response.json();
    },

    getById: async (id) => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/prospects/${id}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return response.json();
    },

    create: async (prospectData) => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/prospects`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(prospectData)
        });
        return response.json();
    },

    update: async (id, prospectData) => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/prospects/${id}`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(prospectData)
        });
        return response.json();
    },

    delete: async (id) => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/prospects/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return response.json();
    }
};

/**
 * Visits API Service
 */
export const visitesAPI = {
    getAll: async () => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/visites`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return response.json();
    },

    getById: async (id) => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/visites/${id}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return response.json();
    },

    create: async (visiteData) => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/visites`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(visiteData)
        });
        return response.json();
    },

    delete: async (id) => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/visites/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return response.json();
    }
};

/**
 * Products API Service
 */
export const produitsAPI = {
    getAll: async () => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/produits`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return response.json();
    },

    getById: async (id) => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/produits/${id}`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return response.json();
    },

    create: async (produitData) => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/produits`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(produitData)
        });
        return response.json();
    },

    update: async (id, produitData) => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/produits/${id}`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(produitData)
        });
        return response.json();
    },

    delete: async (id) => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/produits/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        return response.json();
    }
};
