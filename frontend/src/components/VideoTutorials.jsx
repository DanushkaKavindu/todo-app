import { useEffect, useState } from "react";
import { Plus, Trash2, PlayCircle, Minus } from "lucide-react";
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
import ProgressRing from "./ProgressRing.jsx";

export default function VideoTutorials() {
  const { user } = useAuth();
  const [videos, setVideos] = useState([]);
  const [courseName, setCourseName] = useState("");
  const [totalVideos, setTotalVideos] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const videosRef = collection(db, "users", user.uid, "videos");
    const q = query(videosRef, orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setVideos(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return unsubscribe;
  }, [user]);

  const addCourse = async (e) => {
    e.preventDefault();
    if (!courseName.trim() || !totalVideos) return;
    await addDoc(collection(db, "users", user.uid, "videos"), {
      courseName,
      totalVideos: Number(totalVideos),
      completedVideos: 0,
      createdAt: serverTimestamp()
    });
    setCourseName("");
    setTotalVideos("");
  };

  const adjustProgress = async (video, delta) => {
    const completedVideos = Math.max(0, Math.min(video.totalVideos, video.completedVideos + delta));
    await updateDoc(doc(db, "users", user.uid, "videos", video.id), { completedVideos });
  };

  const removeCourse = async (id) => {
    await deleteDoc(doc(db, "users", user.uid, "videos", id));
  };

  return (
    <div className="glass rounded-4xl p-6 shadow-card">
      <div className="mb-4 flex items-center gap-2">
        <PlayCircle size={16} className="text-skyblue" />
        <p className="text-sm font-semibold text-ink/70">Tutorial Videos</p>
      </div>

      <form onSubmit={addCourse} className="mb-4 flex flex-col gap-2 sm:flex-row">
        <input
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
          placeholder="Course or playlist name..."
          className="flex-1 rounded-xl bg-white/70 px-4 py-2.5 text-sm placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-lilac/50"
        />
        <input
          type="number"
          min="1"
          value={totalVideos}
          onChange={(e) => setTotalVideos(e.target.value)}
          placeholder="Total videos"
          className="w-32 rounded-xl bg-white/70 px-3 py-2.5 text-sm placeholder:text-ink/30 focus:outline-none focus:ring-2 focus:ring-lilac/50"
        />
        <button
          type="submit"
          className="flex h-10 w-10 shrink-0 items-center justify-center self-end rounded-xl bg-gradient-to-br from-skyblue to-mint text-white shadow-card sm:self-auto"
        >
          <Plus size={16} />
        </button>
      </form>

      <div className="max-h-72 space-y-3 overflow-y-auto pr-1">
        {loading && <p className="py-6 text-center text-xs text-ink/40">Loading courses...</p>}
        {!loading && videos.length === 0 && (
          <p className="py-6 text-center text-xs text-ink/40">
            No courses yet — track your first tutorial series above.
          </p>
        )}
        {videos.map((v) => {
          const remaining = v.totalVideos - v.completedVideos;
          const percent = v.totalVideos ? (v.completedVideos / v.totalVideos) * 100 : 0;
          return (
            <div
              key={v.id}
              className="flex items-center gap-4 rounded-2xl bg-white/60 px-4 py-3 shadow-sm"
            >
              <ProgressRing percent={percent} size={56} stroke={5} color="#bcd9f7" value={`${Math.round(percent)}%`} />
              <div className="flex-1">
                <p className="text-sm font-medium text-ink/80">{v.courseName}</p>
                <p className="text-[11px] text-ink/40">
                  {v.completedVideos} completed · {remaining} remaining · {v.totalVideos} total
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => adjustProgress(v, -1)}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink/50 shadow-sm hover:text-coral"
                >
                  <Minus size={13} />
                </button>
                <button
                  onClick={() => adjustProgress(v, 1)}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink/50 shadow-sm hover:text-mint"
                >
                  <Plus size={13} />
                </button>
              </div>
              <button onClick={() => removeCourse(v.id)} className="text-ink/20 hover:text-coral">
                <Trash2 size={15} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
