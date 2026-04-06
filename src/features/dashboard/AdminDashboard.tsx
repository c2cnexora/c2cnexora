import { useEffect, useState } from "react";
import { getAdminAnalytics } from "../../services/progressService";

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await getAdminAnalytics();
    setData(res.data);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-black/15 pb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/60">Admin Desk</p>
        <h2 className="font-serif text-3xl text-black">Operations Overview</h2>
      </div>

      {data ? (
        <div className="grid gap-5 md:grid-cols-3">
          <article className="border border-black/20 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-black/60">Students</p>
            <p className="mt-2 text-4xl font-bold text-black">{data.totalStudents}</p>
          </article>

          <article className="border border-black/20 bg-[#f3e8d6] p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-black/60">Active Interns</p>
            <p className="mt-2 text-4xl font-bold text-black">{data.activeInterns}</p>
          </article>

          <article className="border border-black/20 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-black/60">Attendance Rate</p>
            <p className="mt-2 text-4xl font-bold text-black">{data.attendanceRate}%</p>
          </article>
        </div>
      ) : (
        <div className="border border-black/20 bg-white p-6 text-sm text-black/70">Loading admin analytics...</div>
      )}
    </div>
  );
}
