import { useAuth } from "../auth/AuthContext";
import "./SettingsPage.css";

export default function SettingsPage() {
  const { user, logout } = useAuth();

  return (
    <section>
      <h1 className="page-title">Settings</h1>
      <p className="page-subtitle">Quick Capture settings arrive in Phase 7.</p>

      <div className="settings-account">
        <p>Logged in as {user?.email}</p>
        <button className="button" type="button" onClick={logout}>
          Log out
        </button>
      </div>
    </section>
  );
}