import axios from 'axios';

const API_URL = 'http://localhost:8080/api/admin';

// Créer une instance axios avec les configurations par défaut
const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true
});

// Intercepteur pour ajouter le token JWT
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

// Gestion des erreurs
const handleError = (error) => {
    if (error.response) {
        console.error('Erreur réponse:', error.response.data);
        console.error('Status:', error.response.status);
        console.error('Headers:', error.response.headers);
    } else if (error.request) {
        console.error('Erreur requête:', error.request);
    } else {
        console.error('Erreur:', error.message);
    }
    return Promise.reject(error);
};

// Fonctions d'API
export const adminService = {
    // Statistiques
    getStatistics: async () => {
        try {
            const response = await apiClient.get('/accounts/statistics');
            return response.data;
        } catch (error) {
            return handleError(error);
        }
    },

    // Gestion des utilisateurs
    getAllUsers: async () => {
        try {
            const response = await apiClient.get('/utilisateurs');
            return response.data;
        } catch (error) {
            return handleError(error);
        }
    },

    createUser: async (userData) => {
        try {
            const response = await apiClient.post('/utilisateurs', userData);
            return response.data;
        } catch (error) {
            return handleError(error);
        }
    },

    updateUser: async (id, userData) => {
        try {
            const response = await apiClient.put(`/utilisateurs/${id}`, userData);
            return response.data;
        } catch (error) {
            return handleError(error);
        }
    },

    deleteUser: async (id) => {
        try {
            await apiClient.delete(`/utilisateurs/${id}`);
        } catch (error) {
            return handleError(error);
        }
    },

    // Entreprises
    getAllEnterprises: async () => {
        try {
            const response = await apiClient.get('/entreprises');
            return response.data;
        } catch (error) {
            return handleError(error);
        }
    },

    // Offres
    getAllOffers: async () => {
        try {
            const response = await apiClient.get('/offres');
            return response.data;
        } catch (error) {
            return handleError(error);
        }
    }
};

export default adminService;