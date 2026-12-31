import { useAuth } from "../auth/AuthContext";



function getGreeting(hour: number): string {
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const { user } = useAuth();
  const firstName = user?.displayName.split(" ")[0]; 
  const now = new Date();
  const today = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <section>
      <p className="eyebrow">{today}</p>
      <h1 className="page-title">{getGreeting(now.getHours())},{firstName}</h1>
      <p className="page-subtitle">Let's make today count.</p>
    </section>
  );
}