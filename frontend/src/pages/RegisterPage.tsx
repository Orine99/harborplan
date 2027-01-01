import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { Link, Navigate, useLocation } from "react-router";
import { ApiError } from "../api/client";
import type { FieldErrors } from "../api/client";
import { useAuth } from "../auth/AuthContext";
import AuthField from "../auth/AuthField";
import "./AuthPage.css";

export default function RegisterPage(){
    const {user, isLoading, register} = useAuth();
    const location = useLocation();
    const from: string = location.state?.from ?? "/";

    const [form, setForm] = useState({displayName: "", email: "", password: "" });
    const [error, setError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    if(isLoading) return <p role="status">Loading…</p>;
    if (user) return <Navigate to={from} replace />;


     function handleChange(event: ChangeEvent<HTMLInputElement>) {
            const { name, value } = event.target;
            setForm((current) => ({ ...current, [name]: value }));
        }
    
    
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setError(null);
        setFieldErrors({});
        setIsSubmitting(true);

        try {
        await register(form);
        } catch (err) {
        if (err instanceof ApiError) {
            setError(err.message);
            setFieldErrors(err.fieldErrors);
        } else {
            setError("Can't reach the server. Please try again.");
        }
        } finally {
        setIsSubmitting(false);
        }
    }


    return (
            <main className="auth-page">
                <form className="auth-card" onSubmit={handleSubmit}>
                    <p className="eyebrow">HarborPlan</p>
                    <h1 className="page-title">Create your account</h1>

                    {error && (
                    <p className="auth-error" role="alert">
                        {error}
                    </p>
                    )}

                    <AuthField
                    label="Name"
                    name="displayName"
                    autoComplete="name"
                    required
                    maxLength={100}
                    value={form.displayName}
                    onChange={handleChange}
                    error={fieldErrors.displayName}
                    />

                    <AuthField
                    label="Email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={255}
                    value={form.email}
                    onChange={handleChange}
                    error={fieldErrors.email}
                    />

                    <AuthField
                    label="Password (at least 8 characters)"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    maxLength={72}
                    value={form.password}
                    onChange={handleChange}
                    error={fieldErrors.password}
                    />

                    <button className="button" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Creating account…" : "Create account"}
                    </button>

                    <p className="auth-switch">
                    Already have an account?{" "}
                    <Link to="/login" state={location.state}>
                        Log in
                    </Link>
                    </p>
                </form>
            </main>
        );

}