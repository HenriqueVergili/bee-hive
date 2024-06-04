import { createContext, useContext, useEffect, useState } from "react";
import { useUser } from "./UserContext";
import axios from "axios";
import * as SecureStore from "expo-secure-store";
import { getUserByEmail } from "@/services/apiService";

interface AuthProps {
  authState?: {
    email: string | null;
    password: string | null;
    authenticated: boolean | null;
    isLoaded: boolean;
  };
  onRegister?: (email: string, name: string, password: string) => Promise<any>;
  onLogin?: (email: string, password: string) => Promise<any>;
  onLogout?: () => Promise<any>;
}

const EMAIL_USER = "user_email";
const PASSWORD_USER = "user_password";

const AuthContext = createContext<AuthProps>({
  authState: {
    email: null,
    password: null,
    authenticated: null,
    isLoaded: false,
  },
});

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }: any) => {
  const { setUser } = useUser();
  const [authState, setAuthState] = useState<{
    email: string | null;
    password: string | null;
    authenticated: boolean | null;
    isLoaded: boolean;
  }>({
    email: null,
    password: null,
    authenticated: null,
    isLoaded: false,
  });

  useEffect(() => {
    const loadToken = async () => {
      const email = await SecureStore.getItemAsync(EMAIL_USER);
      const password = await SecureStore.getItemAsync(PASSWORD_USER);
      if (email && password) {
        setAuthState({ email, password, authenticated: true, isLoaded: true });
        await getUserByEmail(email).then((data) => {
          setUser(data);
        });
      } else {
        setAuthState({
          email: null,
          password: null,
          authenticated: false,
          isLoaded: true,
        });
      }
    };

    loadToken();
  }, []);

  const register = async (email: string, name: string, password: string) => {
    try {
      console.log(
        "Register request",
        "email" + email,
        "name" + name,
        "password" + password
      );
      const response = await axios.post(
        `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-sign-up-user`,
        {
          email,
          name,
          password,
          expoToken: "",
        }
      );

      if (response.status !== 201) {
        return {
          error: true,
          msg: response.data.message,
        };
      }
      return response.status;
    } catch (error) {
      console.error("Error register", error);
      return {
        error: true,
        msg: (error as any).response.data.message,
        issues: (error as any).response.data.issues,
      };
    }
  };

  const login = async (email: string, password: string) => {
    try {
      console.log("Login request", email, password);
      console.log("API URL", process.env.EXPO_PUBLIC_API_URL);
      const response = await axios.post(
        `https://us-central1-perfect-altar-420513.cloudfunctions.net/hive-login-user`,
        {
          email,
          password,
        }
      );
      console.log("resposta deo lgoi", response.data);
      await getUserByEmail(email).then((data) => {
        setUser(data);
        console.log("User data", data);
      });

      console.log("Login response", response);

      if (response.status !== 200) {
        console.log("Login error", response);
        return { error: true, msg: response.data.message };
      }

      console.log("Login response", response.status);
      setAuthState({
        email: email,
        password: password,
        authenticated: true,
        isLoaded: true,
      });

      await SecureStore.setItemAsync(EMAIL_USER, email);
      await SecureStore.setItemAsync(PASSWORD_USER, password);
      return response;
    } catch (error) {
      return { error: true, msg: (error as any).response.data.message };
    }
  };

  const logout = async () => {
    await SecureStore.deleteItemAsync(EMAIL_USER);
    await SecureStore.deleteItemAsync(PASSWORD_USER);
    setAuthState({
      email: null,
      password: null,
      authenticated: false,
      isLoaded: true,
    });
  };

  const value = {
    onRegister: register,
    onLogin: login,
    onLogout: logout,
    authState,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
