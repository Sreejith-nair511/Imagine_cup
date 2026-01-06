"use client"

import { apiService } from '../services/api';

export interface User {
  id: string
  email: string
  name: string
  role: "admin" | "analyst" | "viewer"
  avatar?: string
  tenantId?: string
}

// Updated authentication functions to use backend API
export async function login(email: string, password: string): Promise<{ user: User, token: string } | null> {
  try {
    const response = await apiService.login(email, password);
    
    if (response && response.token && response.user) {
      // Store the token in localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("sentinelai_token", response.token);
      }
      
      // Return user data in the expected format
      return {
        user: {
          id: response.user.id,
          email: response.user.email,
          name: response.user.email.split('@')[0], // Use part of email as name
          role: response.user.role || 'viewer',
        },
        token: response.token
      };
    }
    
    return null;
  } catch (error) {
    console.error('Login failed:', error);
    return null;
  }
}

export async function logout(): Promise<void> {
  // Remove the token from localStorage
  if (typeof window !== "undefined") {
    localStorage.removeItem("sentinelai_token");
  }
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null;

  const token = localStorage.getItem("sentinelai_token");
  if (!token) return null;

  // In a real implementation, we would decode the JWT or call an API to get user info
  // For now, we'll use localStorage to store user data as well
  const userJson = localStorage.getItem("sentinelai_user");
  if (!userJson) return null;

  try {
    return JSON.parse(userJson) as User;
  } catch {
    return null;
  }
}

export function setCurrentUser(user: User | null): void {
  if (typeof window === "undefined") return;

  if (user) {
    localStorage.setItem("sentinelai_user", JSON.stringify(user));
  } else {
    localStorage.removeItem("sentinelai_user");
  }
}

// Function to get the current token
export function getCurrentToken(): string | null {
  if (typeof window === "undefined") return null;
  
  return localStorage.getItem("sentinelai_token");
}

// Function to validate the token with the backend
export async function validateToken(token: string): Promise<User | null> {
  try {
    const response = await apiService.validateToken(token);
    if (response && response.user) {
      return {
        id: response.user.id,
        email: response.user.email,
        name: response.user.email.split('@')[0],
        role: response.user.role || 'viewer',
      };
    }
    return null;
  } catch (error) {
    console.error('Token validation failed:', error);
    return null;
  }
}