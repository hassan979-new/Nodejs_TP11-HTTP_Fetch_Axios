import api from './axiosInstance';

const TOKEN_KEY = 'auth_token';

const authService = {
  // Connexion — envoie email/password, stocke le token JWT retourné
  login: async (email, password) => {
    try {
      const response = await api.post('/login', { email, password });
      const { token } = response.data;
      localStorage.setItem(TOKEN_KEY, token);
      return response.data.user;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Échec de la connexion');
    }
  },

  // Déconnexion — supprime le token du localStorage
  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
  },

  // Retourne true si un token existe (utilisateur connecté)
  isAuthenticated: () => {
    return !!localStorage.getItem(TOKEN_KEY);
  },

  // Retourne le token brut (utilisé par axiosInstance pour les en-têtes)
  getToken: () => {
    return localStorage.getItem(TOKEN_KEY);
  },

  // Récupère le profil de l'utilisateur connecté
  getProfile: async () => {
    try {
      const response = await api.get('/profile');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Échec de la récupération du profil');
    }
  },
};

export default authService;