const API_BASE = "/api/v1";
const TOKEN_KEY = "harborplan.token";


export type FieldErrors = Record<string, string>;
 
export function getToken(): string | null{
 return localStorage.getItem(TOKEN_KEY);
}


export function saveToken(token: string): void{
    localStorage.setItem(TOKEN_KEY, token);
}



export function clearToken(): void{
    localStorage.removeItem(TOKEN_KEY);
}


export class ApiError extends Error{
    status: number;
    fieldErrors: FieldErrors;

    constructor(status: number, message: string, fieldErrors: FieldErrors = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }

}

export async function apiFetch<T> (path: string, options: RequestInit ={}): Promise<T>{

    const headers = new Headers(options.headers);
    const token = getToken();
    if (options.body) headers.set("Content-Type", "application/json");
    if (token) headers.set("Authorization", `Bearer ${token}`);

    const response = await fetch(`${API_BASE}${path}`, { ...options, headers });

    if(!response.ok){
          // Our backend sends a ProblemDetail, but some errors have an empty body.
         const problem = await response.json().catch(()=> null);
         throw new ApiError(
            response.status,
            problem?.detail ?? "Something went wrong. Please try again.",
            problem?.errors
         );

    }
    return response.json() as Promise<T>;
}