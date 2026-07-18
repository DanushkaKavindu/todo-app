import { useEffect, useState } from "react";
import { Plus, Trash2, Target } from "lucide-react";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp
} from "firebase/firestore";
import { db } from "../firebase.js";
import { useAuth } from "../context/AuthContext.jsx";

const STATUS_COLORS = {
  planned: "bg-skyblue/30 text-ink/60",
  "in-progress": "bg-blush/40 text-ink/60",
  achieved: "bg-mint/40 text-ink/60"
};

export default function FuturePlans() {
  const { user } = useAuth();
  const [plans, setPlans] = useState([]);
  const [title, setTitle] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const plansRef = collection(db, "users", user.uid, "plans");
    const q = query(plansRef, orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setPlans(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return unsubscribe;
  }, [user]);

  const addPlan = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await addDoc(collection(db, "users", user.uid, "plans"), {
      title,
      targetDate: targetDate || null,
      status: "planned",
      createdAt: serverTimestamp()
    });
    setTitle("");
    setTargetDate("");
  };

  const cycleStatus = async (plan) => {
    const order = ["planned", "in-progress", "achieved"];
    const next = order[(order.indexOf(plan.status) + 1) % order.length];
    await updateDoc(doc(db, "users", user.uid, "plans", plan.id), { status: next });
  };

  const removePlan = async (id) => {
    await deleteDoc(doc(db, "users", user.uid, "plans", id));
  };

  return (
    <div className="glass rounded-4xl p-6 shadow-card">
      <div className="mb-4 flex items-center gap-2">
        <Target size={16} className="text-lilac" />
        <p className="text-sm font-semibold text-ink/70">Future Plans</p>
      </div>

      <form onSubmit={addPlan} className="mb-4 flex flex-col gap-2 sm:flex-row">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="A goal you're working toward..."
          className="flex-1 rounded-xl bg-white/70 px-4 py-2.5 text-sm placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-lilac/50"
        />
        <input
          type="date"
          value={targetDate}
          onChange={(e) => setTargetDate(e.target.value)}
          className="rounded-xl bg-white/70 px-3 py-2.5 text-sm text-ink/60 focus:outline-none focus:ring-2 focus:ring-lilac/50"
        />
        <button
          type="submit"
          className="flex h-10 w-10 shrink-0 items-center justify-center self-end rounded-xl bg-gradient-to-br from-lilac to-blush text-white shadow-card sm:self-auto"
        >
          <Plus size={16} />
        </button>
      </form>

      <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
        {loading && <p className="py-6 text-center text-xs text-ink/40">Loading plans...</p>}
        {!loading && plans.length === 0 && (
          <p className="py-6 text-center text-xs text-ink/40">
            No future plans yet — what are you working toward?
          </p>
        )}
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="flex items-center gap-3 rounded-2xl bg-white/60 px-4 py-3 shadow-sm"
          >
            <div className="flex-1">
              <p className="text-sm text-ink/80">{plan.title}</p>
              {plan.targetDate && (
                <p className="text-[11px] text-ink/40">
                  Target: {new Date(plan.targetDate).toLocaleDateString()}
                </p>
              )}
            </div>
            <button
              onClick={() => cycleStatus(plan)}
              className={`rounded-full px-3 py-1 text-[11px] font-medium capitalize ${STATUS_COLORS[plan.status]}`}
            >
              {plan.status}
            </button>
            <button onClick={() => removePlan(plan.id)} className="text-ink/20 hover:text-coral">
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
