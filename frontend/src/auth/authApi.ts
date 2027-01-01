import {apiFetch} from "../api/client";


export interface RegisterInput{
    displayName: string;
    email: string;
    password: string;
}

export interface User{
    id: number;
    email: string;
    displayName: string;
    createdAt: string;
}


export interface AuthResponse{
    accessToken: string;
    tokenType: string;
    expiresIn: number;
    user: User;
}



export function loginRequest(email: string, password: string): Promise<AuthResponse>{

    return apiFetch<AuthResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify({email, password}),
    });
}

export function fetchCurrentUser(): Promise<User> {
  return apiFetch<User>("/users/me");
}


export function registerRequest(input: RegisterInput): Promise<User>{
    return apiFetch<User>("/auth/register", {
        method: "POST",
        body: JSON.stringify(input),
    });
}