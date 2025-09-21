import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { auth } from '../firebase/config';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // For development without Firebase
  const useMockAuth = process.env.REACT_APP_USE_MOCK_AUTH === 'true';
  
  // Register function
  async function register(email, password, displayName) {
    setError('');
    try {
      if (useMockAuth) {
        // Mock registration
        console.log('Mock register:', email, displayName);
        localStorage.setItem('mockUser', JSON.stringify({ 
          uid: 'mock-user-id',
          email,
          displayName
        }));
        setCurrentUser({ uid: 'mock-user-id', email, displayName });
        return { user: { uid: 'mock-user-id', email, displayName } };
      }
      
      const result = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(result.user, { displayName });
      
      // Create user profile in backend
      const response = await fetch('/api/users/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          uid: result.user.uid,
          email: result.user.email,
          display_name: displayName
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create user profile');
      }
      
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }
  
  // Login function
  async function login(email, password) {
    setError('');
    try {
      if (useMockAuth) {
        // Mock login
        console.log('Mock login:', email);
        const mockUser = { 
          uid: 'mock-user-id',
          email,
          displayName: 'Mock User'
        };
        localStorage.setItem('mockUser', JSON.stringify(mockUser));
        setCurrentUser(mockUser);
        return { user: mockUser };
      }
      
      return await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }
  
  // Logout function
  async function logout() {
    setError('');
    try {
      if (useMockAuth) {
        // Mock logout
        console.log('Mock logout');
        localStorage.removeItem('mockUser');
        setCurrentUser(null);
        return;
      }
      
      await signOut(auth);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }
  
  // Update user profile
  async function updateUserProfile(data) {
    setError('');
    try {
      if (useMockAuth) {
        // Mock update
        console.log('Mock update profile:', data);
        const mockUser = JSON.parse(localStorage.getItem('mockUser') || '{}');
        const updatedUser = { ...mockUser, ...data };
        localStorage.setItem('mockUser', JSON.stringify(updatedUser));
        setCurrentUser(updatedUser);
        return updatedUser;
      }
      
      const user = auth.currentUser;
      
      if (data.displayName) {
        await updateProfile(user, { displayName: data.displayName });
      }
      
      // Update user profile in backend
      const token = await user.getIdToken();
      const response = await fetch('/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          display_name: data.displayName,
          phone_number: data.phoneNumber,
          profile_picture: data.profilePicture
        }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update user profile');
      }
      
      // Refresh user
      setCurrentUser({ ...user });
      return user;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }
  
  // Effect for auth state changes
  useEffect(() => {
    if (useMockAuth) {
      // Check for mock user in localStorage
      const mockUser = JSON.parse(localStorage.getItem('mockUser') || 'null');
      setCurrentUser(mockUser);
      setLoading(false);
      return;
    }
    
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    
    return unsubscribe;
  }, [useMockAuth]);
  
  const value = {
    currentUser,
    loading,
    error,
    register,
    login,
    logout,
    updateUserProfile
  };
  
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
