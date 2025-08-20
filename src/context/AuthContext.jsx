import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext();

// Initial state
const initialState = {
  user: null,
  isAuthenticated: false,
  userType: null, // 'user' or 'doctor'
  loading: true,
};

// Action types
const actionTypes = {
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGOUT: 'LOGOUT',
  SET_LOADING: 'SET_LOADING',
  INIT_AUTH: 'INIT_AUTH',
};

// Reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.LOGIN_SUCCESS:
      return {
        ...state,
        user: action.payload.user,
        isAuthenticated: true,
        userType: action.payload.userType,
        loading: false,
      };
    case actionTypes.LOGOUT:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        userType: null,
        loading: false,
      };
    case actionTypes.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };
    case actionTypes.INIT_AUTH:
      return {
        ...state,
        user: action.payload.user,
        isAuthenticated: action.payload.isAuthenticated,
        userType: action.payload.userType,
        loading: false,
      };
    default:
      return state;
  }
};

// Helper functions for localStorage
const getStorageData = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error(`Error getting ${key} from localStorage:`, error);
    return null;
  }
};

const setStorageData = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error setting ${key} to localStorage:`, error);
  }
};

// AuthProvider component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Initialize auth state from localStorage on app start
  useEffect(() => {
    const initializeAuth = () => {
      const currentUser = getStorageData('currentUser');
      const userType = getStorageData('userType');
      
      if (currentUser && userType) {
        dispatch({
          type: actionTypes.INIT_AUTH,
          payload: {
            user: currentUser,
            isAuthenticated: true,
            userType: userType,
          },
        });
      } else {
        dispatch({
          type: actionTypes.INIT_AUTH,
          payload: {
            user: null,
            isAuthenticated: false,
            userType: null,
          },
        });
      }
    };

    initializeAuth();
  }, []);

  // Login function - only for patients/users, doctor option removed
  const login = (email, password, userType = 'user') => {
    const users = getStorageData('users') || [];
    
    let foundUser = null;
    // Always use 'user' type
    let actualUserType = 'user';

    // Only check user accounts
    foundUser = users.find(user => user.email === email && user.password === password);

    if (foundUser) {
      const userToStore = { ...foundUser };
      delete userToStore.password; // Don't store password in localStorage
      
      setStorageData('currentUser', userToStore);
      setStorageData('userType', actualUserType);
      
      dispatch({
        type: actionTypes.LOGIN_SUCCESS,
        payload: {
          user: userToStore,
          userType: actualUserType,
        },
      });
      
      return { success: true, user: userToStore, userType: actualUserType };
    }
    
    return { success: false, message: 'Invalid credentials' };
  };

  // Register function - only for patients/users, doctor option removed
  const register = (userData, userType = 'user') => {
    const { email, password, ...otherData } = userData;
    
    // Check if user already exists
    const users = getStorageData('users') || [];
    
    const existingUser = users.find(user => user.email === email);
    
    if (existingUser) {
      return { success: false, message: 'User already exists with this email' };
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      email,
      password,
      ...otherData,
      createdAt: new Date().toISOString(),
    };

    // Always register as user
    const updatedUsers = [...users, newUser];
    setStorageData('users', updatedUsers);

    return { success: true, message: 'Registration successful' };
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userType');
    dispatch({ type: actionTypes.LOGOUT });
  };

  const value = {
    ...state,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
