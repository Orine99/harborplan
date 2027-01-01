import { useState } from "react";
import type { SubmitEvent } from "react";
import {Link , Navigate, useLocation } from "react-router";
import { ApiError } from "../api/client";
import { useAuth } from "../auth/AuthContext";
import "./AuthPage.css";

export default function LoginPage(){
    const {user, isLoading, login} = useAuth();
    const location = useLocation();
    const from: string = location.state?.from ?? "/";

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

      if (isLoading) return <p role="status">Loading…</p>;
      if (user) return <Navigate to={from} replace />;

      async function handleSubmit(event: SubmitEvent<HTMLFormElement>){
        event.preventDefault();
        setError(null);
        setIsSubmitting(true);

        try{
            await login (email, password)
        }catch(err){
            setError(
            err instanceof ApiError ? err.message : "Can't reach the server. Please try again."
        );
        }finally{
            setIsSubmitting(false);
        }
      }

      return(
            <main className="auth-page">
                <form className="auth-card" onSubmit={handleSubmit}>
                   <p className="eyebrow">HarborPlan</p>
                   <h1 className="page-title">Welcome back</h1>

                    {error && (
                    <p className="auth-error" role="alert">
                        {error}
                    </p>
                    )}

                    <label className="auth-field">
                     Email
                     <input
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                    />
                    </label>
                    <label className="auth-field">
                     Password
                    <input
                        type="password"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                    />
                    </label>
                    <button className="button" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Logging in…" : "Log in"}
                    </button>

                    <p className="auth-switch">
                    New to HarborPlan?{" "}
                    <Link to="/register" state={location.state}>
                        Create an account
                    </Link>
                    </p>

                </form>
            </main>
      );


}