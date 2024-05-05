import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import * as SecureStore from "expo-secure-store";

interface AuthProps {
  authState?: {
    token: string | null;
    authenticated: boolean | null;
    isLoaded: boolean;
  };
  onRegister?: (email: string, password: string) => Promise<any>;
  onLogin?: (email: string, password: string) => Promise<any>;
  onLogout?: () => Promise<any>;
}

const TOKEN_KEY = "my-jwt";
export const API_URL =
  "https://us-central1-perfect-altar-420513.cloudfunctions.net";
const AuthContext = createContext<AuthProps>({
  authState: { token: null, authenticated: null, isLoaded: false },
});

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }: any) => {
  const [authState, setAuthState] = useState<{
    token: string | null;
    authenticated: boolean | null;
    isLoaded: boolean;
  }>({
    token: null,
    authenticated: null,
    isLoaded: false,
  });

  useEffect(() => {
    const loadToken = async () => {
      const token = await SecureStore.getItemAsync(TOKEN_KEY);
      if (token) {
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        setAuthState({ token, authenticated: true, isLoaded: true });
      }
      setAuthState({ token: null, authenticated: false, isLoaded: true });
    };

    loadToken();
  }, []);

  const register = async (email: string, name: string, password: string) => {
    try {
      return await axios.post(`${API_URL}/hive-sign-up-user`, {
        email,
        name,
        password,
      });
    } catch (error) {
      return { error: true, msg: (error as any).response.data.message };
    }
  };

  const login = async (email: string, password: string) => {
    try {
      console.log("Login request", email, password);
      const response = await axios.post(`${API_URL}/hive-login-user`, {
        email,
        password,
      });

      console.log("Login response", response.data);
      setAuthState({
        token: response.data.token,
        authenticated: true,
        isLoaded: true,
      });

      axios.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${response.data.token}`;

      await SecureStore.setItemAsync(TOKEN_KEY, response.data.token);
      return response;
    } catch (error) {
      return { error: true, msg: (error as any).response.data.message };
    }
  };

  const logout = async () => {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    axios.defaults.headers.common["Authorization"] = "";
    setAuthState({ token: null, authenticated: false, isLoaded: true });
  };

  const value = {
    onRegister: register,
    onLogin: login,
    onLogout: logout,
    authState,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
