import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, User } from '@/types';
import Cookies from 'js-cookie';

const getInitialState = (): AuthState => {
  if (typeof window === 'undefined') {
    return {
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
      loading: false,
    };
  }
  
  const token = Cookies.get('access_token');
  const refreshToken = Cookies.get('refresh_token');
  
  return {
    user: null,
    token: token || null,
    refreshToken: refreshToken || null,
    isAuthenticated: !!token,
    loading: false,
  };
};

const initialState: AuthState = getInitialState();

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setAuth: (state, action: PayloadAction<{ user: User; token: string; refreshToken: string }>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
      state.isAuthenticated = true;
      state.loading = false;
      
      // Store in cookies
      Cookies.set('access_token', action.payload.token);
      Cookies.set('refresh_token', action.payload.refreshToken);
    },
    initializeAuth: (state) => {
      const token = Cookies.get('access_token');
      const refreshToken = Cookies.get('refresh_token');
      
      if (token) {
        state.token = token;
        state.refreshToken = refreshToken || null;
        state.isAuthenticated = true;
      }
    },
    clearAuth: (state) => {
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.loading = false;
      
      // Remove from cookies
      Cookies.remove('access_token');
      Cookies.remove('refresh_token');
    },
  },
});

export const { setLoading, setAuth, initializeAuth, clearAuth } = authSlice.actions;
export default authSlice.reducer;