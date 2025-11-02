import { create } from 'zustand';

const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  
  // Login
  login: (userData) => {
    set({
      user: userData,
      isAuthenticated: true,
    });
  },
  
  // Signup
  signup: (userData) => {
    set({
      user: userData,
      isAuthenticated: true,
    });
  },
  
  // Logout
  logout: () => {
    set({
      user: null,
      isAuthenticated: false,
    });
  },
  
  // Update user
  updateUser: (userData) => {
    set((state) => ({
      user: { ...state.user, ...userData },
    }));
  },
}));

export default useAuthStore;