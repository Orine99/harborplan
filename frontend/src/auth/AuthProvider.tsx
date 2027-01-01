import {useEffect, useState} from 'react';
import type {ReactNode} from 'react';
import {ApiError, clearToken, getToken, saveToken} from "../api/client";
import {AuthContext} from "./AuthContext";
import {fetchCurrentUser, loginRequest, registerRequest} from "./authApi";
import type { RegisterInput, User} from "./authApi";



export default function AuthProvider({children}: {children: ReactNode}){
    const [user, setUser] = useState<User | null>(null);
    // Only "loading" if there is a saved token to check.
    const [isLoading, setIsLoading] = useState(()=>getToken() !== null);

    useEffect(()=>{
        if (!getToken()) return;


        let ignore = false;

        fetchCurrentUser()
         .then((currentUser) => {
            if(!ignore) setUser(currentUser);
        })
        .catch((error: unknown) => {
             // 401 = expired or invalid token, 404 = account no longer exists.

        if (!ignore && error instanceof ApiError && [401, 404].includes(error.status)) {
          clearToken();
            }
        })
        .finally(() => {
        if (!ignore) setIsLoading(false);
        });

    },[]);

    async  function login(email: string, password: string){
        clearToken();
        const response = await loginRequest(email, password);
        saveToken(response.accessToken);
        setUser(response.user);
    }

    async function register(input: RegisterInput){
        clearToken();
        await registerRequest(input);
        await login(input.email, input.password);
    }

    function logout(){
        clearToken();
        setUser(null);
    }

    return(
         <AuthContext value={{ user, isLoading, login, register, logout }}>{children}</AuthContext>
    );
}