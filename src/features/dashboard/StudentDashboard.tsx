import { useEffect, useState } from "react";
import { getProgress } from "../../services/progressService";

export default function StudentDashboard() {
  const [data, setData] = useState<any>(null);
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await getProgress(user.email);
    setData(res.data);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-black/15 pb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/60">Student Desk</p>
        <h2 className="font-serif text-3xl text-black">Performance Snapshot</h2>
      </div>

      {data ? (
        <div className="grid gap-5 lg:grid-cols-[2fr_1fr]">
          <article className="border border-black/20 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-black/60">Progress Meter</p>
            <p className="mt-3 text-4xl font-bold text-black">{data.progress}%</p>

            <div className="mt-4 h-3 w-full rounded-full bg-black/10">
              <div className="h-3 rounded-full bg-black" style={{ width: `${data.progress}%` }} />
            </div>

            <p className="mt-4 text-sm text-black/70">
              Completed Tasks: <span className="font-semibold text-black">{data.completedTasks}</span> / {data.totalTasks}
            </p>
          </article>

          <article className="border border-black/20 bg-[#f3e8d6] p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-black/60">Career Score</p>
            <p className="mt-3 text-4xl font-bold text-black">{data.score}/100</p>
            <p className="mt-2 text-sm text-black/70">Current readiness benchmark based on your delivery and consistency.</p>
          </article>
        </div>
      ) : (
        <div className="border border-black/20 bg-white p-6 text-sm text-black/70">Loading dashboard data...</div>
      )}
    </div>
  );
}
