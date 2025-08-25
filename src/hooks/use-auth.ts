
'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// NOTE: This is a mock authentication store.
// In a real application, this would be handled by a proper authentication service.

interface User {
  username: string;
  email: string;
  avatarUrl: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  signup: (username: string, email: string, password: string) => void;
}

// Mock user database
const MOCK_USERS = [
    {
        username: 'Alex Doe',
        email: 'alex.doe@example.com',
        password: 'password123',
    }
];

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      
      login: (email, password) => {
        const userInDb = MOCK_USERS.find(u => u.email === email);
        
        if (!userInDb) {
            throw new Error("User not found.");
        }

        if (userInDb.password !== password) {
            throw new Error("Invalid password.");
        }

        set({ 
            isAuthenticated: true, 
            user: { 
                username: userInDb.username,
                email: userInDb.email,
                avatarUrl: `https://i.pravatar.cc/150?u=${userInDb.email}`
            } 
        });
      },

      logout: () => {
        set({ isAuthenticated: false, user: null });
      },

      signup: (username, email, password) => {
        if (MOCK_USERS.some(u => u.email === email)) {
            throw new Error("An account with this email already exists.");
        }
        
        // In a real app, you would hash the password here.
        const newUser = { username, email, password };
        MOCK_USERS.push(newUser);
        
        // We don't automatically log in the user after signup for this demo
      },
    }),
    {
      name: 'auth-storage', // name of the item in storage (must be unique)
    }
  )
);
