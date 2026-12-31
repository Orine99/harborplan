import { NavLink } from "react-router";
import { LayoutDashboard, ListTodo, CalendarDays, Settings } from "lucide-react";
import "./Sidebar.css";
import { useAuth } from "../../auth/AuthContext";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/tasks", label: "Tasks", icon: ListTodo },
  { to: "/schedule", label: "Schedule", icon: CalendarDays },
  { to: "/settings", label: "Settings", icon: Settings },
];


function getInitials(name: string): string {
  const words = name.split(" ").filter(Boolean);
  return words.slice(0, 2).map((word) => word[0].toUpperCase()).join("");
} 

export default function Sidebar() {

  const { user } = useAuth();
  const displayName = user?.displayName ?? "";

  return (
    <aside className="sidebar">
      <div className="sidebar__logo">HarborPlan</div>

      <nav className="sidebar__nav" aria-label="Main">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              isActive ? "sidebar__link sidebar__link--active" : "sidebar__link"
            }
          >
            <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar__user">
        <div className="sidebar__avatar">{getInitials(displayName)}</div>
        <div>
          <div className="sidebar__user-name">{displayName}</div>
          <div className="sidebar__user-link">View profile</div>
        </div>
      </div>
    </aside>
  );
}