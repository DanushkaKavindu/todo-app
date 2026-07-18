import { Search } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 18) return "Good Afternoon";
  return "Good Evening";
}

export default function Topbar() {
  const { user } = useAuth();
  const now = new Date();
  const dateStr = now.toLocaleDateString(undefined, { day: "2-digit", month: "short" });
  const timeStr = now.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-2 text-sm text-ink/60">
        <span className="text-lg">🌤️</span>
        <div>
          <p className="font-semibold text-ink/80">
            {getGreeting()}, {user?.displayName?.split(" ")[0] || "there"}!
          </p>
          <p className="text-xs text-ink/40">
            {dateStr}, {timeStr}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="glass flex h-10 w-10 items-center justify-center rounded-xl shadow-card">
          <Search size={16} className="text-ink/50" />
        </div>
        <nav className="glass hidden gap-6 rounded-xl px-5 py-2.5 text-sm font-medium text-ink/50 shadow-card sm:flex">
          <span className="cursor-pointer text-ink/80">Dashboard</span>
          <span className="relative cursor-pointer text-ink/80">
            Tasks
            <span className="absolute -right-2 -top-1 h-1.5 w-1.5 rounded-full bg-coral" />
          </span>
          <span className="cursor-pointer">Reports</span>
        </nav>
      </div>
    </div>
  );
}
