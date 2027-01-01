import {createContext, useContext} from "react";
import type  {RegisterInput ,User} from "./authApi";


interface AuthContextType{
    user: User | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (input: RegisterInput) => Promise<void>
    logout: () => void;
}


export const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth(): AuthContextType{
    const value = useContext(AuthContext);
     if (!value) throw new Error("useAuth must be used inside <AuthProvider>");
  return value;
}

