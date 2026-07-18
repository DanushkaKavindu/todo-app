import { useState, useMemo } from "react";
import { ListChecks, Target, PlayCircle, Flame } from "lucide-react";
import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar.jsx";
import TrendChart from "../components/TrendChart.jsx";
import StatCard from "../components/StatCard.jsx";
import TaskPanel from "../components/TaskPanel.jsx";
import FuturePlans from "../components/FuturePlans.jsx";
import VideoTutorials from "../components/VideoTutorials.jsx";

const trendData = [
  { label: "Mon", value: 40 },
  { label: "Tue", value: 55 },
  { label: "Wed", value: 48 },
  { label: "Thu", value: 70, highlight: true },
  { label: "Fri", value: 65 },
  { label: "Sat", value: 80 },
  { label: "Sun", value: 90 }
];

export default function Dashboard() {
  const [active, setActive] = useState("overview");

  return (
    <div className="min-h-screen w-full">
      <Sidebar active={active} onNavigate={setActive} />

      <main className="mx-auto max-w-7xl px-5 py-8 md:pl-32 md:pr-8">
        <Topbar />

        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
            What's Up With Your
            <br />
            <span className="text-4xl sm:text-5xl">Progress, Today!</span> <span>🎯</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left column: trend + stat pills */}
          <div className="space-y-6 lg:col-span-1">
            <TrendChart data={trendData} />
            <div className="grid grid-cols-2 gap-4">
              <StatCard
                icon={<ListChecks size={17} className="text-lilac" />}
                label="Tasks Today"
                value="Good"
                accent="bg-lilac/20"
              />
              <StatCard
                icon={<Flame size={17} className="text-coral" />}
                label="Streak"
                value="6 days"
                accent="bg-coral/20"
              />
              <StatCard
                icon={<Target size={17} className="text-skyblue" />}
                label="Active Plans"
                value="Normal"
                accent="bg-skyblue/20"
              />
              <StatCard
                icon={<PlayCircle size={17} className="text-mint" />}
                label="Learning"
                value="On track"
                accent="bg-mint/20"
              />
            </div>
            <FuturePlans />
          </div>

          {/* Middle column: tasks */}
          <div className="lg:col-span-1">
            <TaskPanel />
          </div>

          {/* Right column: tutorials */}
          <div className="lg:col-span-1">
            <VideoTutorials />
          </div>
        </div>
      </main>
    </div>
  );
}
