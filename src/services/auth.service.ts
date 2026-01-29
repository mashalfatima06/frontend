import Cookie from 'js-cookie';
import api from './api';
import { mockUser, mockUsers } from './mock-data';

const TOKEN_KEY = 'erp_auth_token';
const USER_KEY = 'erp_user';

/**
 * Authentication Service
 * Handles login, logout, and token management
 */

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

/**
 * Login user with email and password
 * Stores token in both localStorage and cookie for redundancy
 * Falls back to mock data if backend is unavailable
 */
export async function login(credentials: LoginRequest): Promise<LoginResponse> {
  try {
    const response = await api.post<LoginResponse>('/auth/login', credentials);
    
    const { token, user } = response.data;
    
    // Store token in localStorage
    localStorage.setItem(TOKEN_KEY, token);
    
    // Store token in cookie (httpOnly would be better in production)
    Cookie.set(TOKEN_KEY, token, { 
      expires: 7,
      sameSite: 'Lax'
    });
    
    // Store user info
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    
    return response.data;
  } catch (error: any) {
    // Demo mode: allow login with demo credentials
    const demoUser = mockUsers[credentials.email];
    
    if (demoUser && credentials.password === 'password123') {
      const mockToken = 'demo-token-' + Date.now();
      
      // Store token
      localStorage.setItem(TOKEN_KEY, mockToken);
      Cookie.set(TOKEN_KEY, mockToken, { 
        expires: 7,
        sameSite: 'Lax'
      });
      
      // Store user
      localStorage.setItem(USER_KEY, JSON.stringify(demoUser));
      
      return {
        token: mockToken,
        user: demoUser,
      };
    }
    
    throw {
      message: error.message || 'Login failed. Try demo@example.com / password123',
      ...error,
    };
  }
}

/**
 * Get stored auth token
 */
export function getAuthToken(): string | null {
  // Try localStorage first, then cookie
  const token = localStorage.getItem(TOKEN_KEY) || Cookie.get(TOKEN_KEY);
  return token || null;
}

/**
 * Get stored user information
 */
export function getStoredUser(): User | null {
  try {
    const user = localStorage.getItem(USER_KEY);
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
}

/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  return !!getAuthToken();
}

/**
 * Clear all auth data and tokens
 */
export function clearAuthToken(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  Cookie.remove(TOKEN_KEY);
}

/**
 * Logout user
 */
export async function logout(): Promise<void> {
  try {
    // Call logout endpoint if available
    await api.post('/auth/logout');
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    // Clear tokens regardless of API response
    clearAuthToken();
  }
}

/**
 * Validate token with backend
 */
export async function validateToken(): Promise<User | null> {
  try {
    const response = await api.get<User>('/auth/me');
    return response.data;
  } catch (error) {
    clearAuthToken();
    return null;
  }
}
