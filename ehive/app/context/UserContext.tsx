import React, { createContext, useState, useContext, ReactNode } from "react";

interface User {
  id: string;
  email: string;
  name?: string;
  description?: string;
  imageUrl?: string;
}

interface UserContextType {
  name: string;
  description: string;
  user: User | null;
  setUser: (user: User | null) => void;
  updateUser: (updatedUser: Partial<User>) => void;
}

const defaultUserContext: UserContextType = {
  user: null,
  setUser: () => {},
  updateUser: () => {},
  name: "",
  description: "",
};

const UserContext = createContext<UserContextType>(defaultUserContext);

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider = ({ children }: UserProviderProps) => {
  const [user, setUser] = useState<User | null>(null);

  const updateUser = (updatedUser: Partial<User>) => {
    setUser((prevUser) => {
      if (!prevUser) return null;
      return { ...prevUser, ...updatedUser };
    });
  };

  return (
    <UserContext.Provider
      value={{ user, setUser, updateUser, name: "", description: "" }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
