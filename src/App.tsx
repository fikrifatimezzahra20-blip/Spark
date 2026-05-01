import { useState } from "react";
import { Header } from "./Components/header";
import  ChallengeCard  from "./Components/challenge-card";
import  StreakTracker  from "./Components/StreakTracker";
import  HistoryItem  from "./Components/HistoryItem";

type Challenge = {
  title: string;
  category: string;
  date: string;
};

export default function App() {
  const [completed, setCompleted] = useState(false);
  const [streak, setStreak] = useState(4);
  const [filter, setFilter] = useState("All");

  const [history, setHistory] = useState<Challenge[]>([
    { title: "10-min meditation", category: "Well-being", date: "2026-04-27" },
    { title: "Learn 5 words", category: "Learning", date: "2026-04-26" },
    { title: "Call a friend", category: "Social", date: "2026-04-25" },
    { title: "Organize desk", category: "Productivity", date: "2026-04-24" },
  ]);

  const today = {
    title: "Write a haiku about today",
    category: "Creativity",
    description: "Express your mood in 3 lines",
  };

  const handleComplete = () => {
    setCompleted(true);
    setStreak(streak + 1);

    const newItem = {
      title: today.title,
      category: today.category,
      date: new Date().toISOString().split("T")[0],
    };

    setHistory([newItem, ...history]);
  };

  const filtered =
    filter === "All"
      ? history
      : history.filter((h) => h.category === filter);

  return (
    <div className="bg-[#71717A] min-h-screen p-4 text-gray-200">
      <Header />

      <ChallengeCard
        challenge={today}
        completed={completed}
        onComplete={handleComplete}
      />

      <StreakTracker streak={streak} />

      <h2 className="mt-6 mb-2 font-semibold">Browse challenges</h2>

      <div className="flex flex-wrap gap-2">
        {["All", "Creativity", "Well-being", "Social"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1 rounded-full transition ${
              filter === f
                ? "bg-[#A78BFA] text-black scale-105"
                : "bg-[#3F3F46] hover:bg-[#A78BFA]"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <h2 className="mt-6 mb-2 font-semibold">Past challenges</h2>

      <div className="space-y-3">
        {filtered.map((item, i) => (
          <HistoryItem key={i} item={item} />
        ))}
      </div>
    </div>
  );
}