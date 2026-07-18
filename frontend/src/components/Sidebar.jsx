import { LayoutGrid, ListTodo, Target, Video, Clock, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

const items = [
  { icon: LayoutGrid, label: "Overview", key: "overview" },
  { icon: ListTodo, label: "Tasks", key: "tasks" },
  { icon: Target, label: "Future Plans", key: "plans" },
  { icon: Video, label: "Tutorials", key: "videos" },
  { icon: Clock, label: "History", key: "history" }
];

export default function Sidebar({ active, onNavigate }) {
  const { logout } = useAuth();

  return (
    <aside className="glass fixed left-0 top-0 z-20 hidden h-full w-24 flex-col items-center justify-between rounded-r-4xl py-8 shadow-soft md:flex">
      <div className="flex flex-col items-center gap-1">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-lilac via-blush to-skyblue shadow-card" />
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-ink/60">
          Pathway
        </p>
      </div>

      <nav className="flex flex-col items-center gap-6">
        {items.map(({ icon: Icon, label, key }) => (
          <button
            key={key}
            title={label}
            onClick={() => onNavigate(key)}
            className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-all ${
              active === key
                ? "bg-white shadow-card text-lilac"
                : "text-ink/40 hover:bg-white/60 hover:text-ink/70"
            }`}
          >
            <Icon size={19} strokeWidth={2} />
          </button>
        ))}
      </nav>

      <button
        onClick={logout}
        title="Log out"
        className="flex h-11 w-11 items-center justify-center rounded-2xl text-coral/70 hover:bg-white/60"
      >
        <LogOut size={19} />
      </button>
    </aside>
  );
}
