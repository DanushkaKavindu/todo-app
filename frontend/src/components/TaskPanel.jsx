import { useEffect, useState } from "react";
import { Plus, Check, Trash2, Loader2 } from "lucide-react";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp
} from "firebase/firestore";
import { db } from "../firebase.js";
import { useAuth } from "../context/AuthContext.jsx";

const TABS = [
  { key: "daily", label: "Daily" },
  { key: "weekly", label: "Weekly" },
  { key: "monthly", label: "Monthly" }
];

export default function TaskPanel() {
  const { user } = useAuth();
  const [tab, setTab] = useState("daily");
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    const tasksRef = collection(db, "users", user.uid, "tasks");
    const q = query(tasksRef, where("frequency", "==", tab), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setTasks(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
        setLoading(false);
      },
      (err) => {
        console.error(err);
        setLoading(false);
      }
    );
    return unsubscribe;
  }, [user, tab]);

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      await addDoc(collection(db, "users", user.uid, "tasks"), {
        title,
        frequency: tab,
        completed: false,
        createdAt: serverTimestamp()
      });
      setTitle("");
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const toggleComplete = async (task) => {
    await updateDoc(doc(db, "users", user.uid, "tasks", task.id), {
      completed: !task.completed
    });
  };

  const removeTask = async (id) => {
    await deleteDoc(doc(db, "users", user.uid, "tasks", id));
  };

  const doneCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="glass rounded-4xl p-6 shadow-card">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-ink/70">Your Tasks</p>
        <span className="text-xs font-medium text-ink/40">
          {doneCount}/{tasks.length} done
        </span>
      </div>

      <div className="mb-4 flex gap-2 rounded-2xl bg-white/50 p-1.5">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex-1 rounded-xl py-2 text-xs font-semibold transition-all ${
              tab === t.key ? "bg-white text-ink shadow-card" : "text-ink/40 hover:text-ink/60"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <form onSubmit={addTask} className="mb-4 flex gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={`Add a ${tab} task...`}
          className="flex-1 rounded-xl border-none bg-white/70 px-4 py-2.5 text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-lilac/50"
        />
        <button
          type="submit"
          disabled={saving}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-lilac to-skyblue text-white shadow-card disabled:opacity-60"
        >
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Plus size={16} />}
        </button>
      </form>

      <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
        {loading && <p className="py-6 text-center text-xs text-ink/40">Loading tasks...</p>}
        {!loading && tasks.length === 0 && (
          <p className="py-6 text-center text-xs text-ink/40">
            No {tab} tasks yet — add your first one above.
          </p>
        )}
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center gap-3 rounded-2xl bg-white/60 px-4 py-3 shadow-sm"
          >
            <button
              onClick={() => toggleComplete(task)}
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                task.completed
                  ? "border-mint bg-mint text-white"
                  : "border-ink/20 text-transparent"
              }`}
            >
              <Check size={13} strokeWidth={3} />
            </button>
            <p
              className={`flex-1 text-sm ${
                task.completed ? "text-ink/30 line-through" : "text-ink/80"
              }`}
            >
              {task.title}
            </p>
            <button onClick={() => removeTask(task.id)} className="text-ink/20 hover:text-coral">
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
