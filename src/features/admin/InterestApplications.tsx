import { useEffect, useState } from "react";
import { getInterests, updateInterestStatus } from "../../services/interestService";
import { getStoredUser } from "../../utils/auth";

type InterestRow = {
  _id: string;
  createdAt: string;
  status: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  city: string;
  collegeName: string;
  course: string;
  currentSemester: string;
  yearOfPassing: string;
  primaryLanguages: string;
  programmingKnowledgeRating: string;
  workedOnProject: string;
  projectDescription?: string;
  technologies: string;
  dailyHours: string;
  primaryGoal: string;
};

export default function InterestApplications() {
  const user = getStoredUser();
  const [rows, setRows] = useState<InterestRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [processingId, setProcessingId] = useState("");

  useEffect(() => {
    fetchRows();
  }, [statusFilter, user.email]);

  const fetchRows = async () => {
    if (!user.email) return;

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await getInterests(user.email, statusFilter);
      setRows(res.data || []);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load applications.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (interestId: string, status: "pending" | "accepted" | "rejected" | "joined") => {
    if (!user.email) return;

    setError("");
    setSuccess("");
    setProcessingId(interestId);

    try {
      const res = await updateInterestStatus(user.email, interestId, status);
      setSuccess(res.data?.message || "Candidate status updated.");
      await fetchRows();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update candidate status.");
    } finally {
      setProcessingId("");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/15 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-black/60">Admin Desk</p>
          <h2 className="font-serif text-3xl text-black">Internship Interest Applications</h2>
        </div>

        <label className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-black/70">Status</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-black/20 bg-white px-3 py-2 text-sm text-black"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
            <option value="joined">Joined</option>
          </select>
        </label>
      </div>

      {error ? <p className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}
      {success ? <p className="border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{success}</p> : null}
      <p className="text-xs text-black/60">
        Status flow: pending to accepted/rejected. Candidate logins are created later only for selected and joined candidates.
      </p>

      {loading ? (
        <div className="border border-black/20 bg-white p-5 text-sm text-black/70">Loading applications...</div>
      ) : rows.length ? (
        <div className="space-y-4">
          {rows.map((item) => (
            <article key={item._id} className="border border-black/20 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/10 pb-3">
                <div>
                  <h3 className="font-serif text-2xl text-black">{item.fullName}</h3>
                  <p className="text-sm text-black/70">
                    {item.email} | {item.mobileNumber}
                  </p>
                </div>
                <div className="text-right text-xs font-semibold uppercase tracking-[0.14em] text-black/60">
                  <p>{new Date(item.createdAt).toLocaleDateString()}</p>
                  <p className="mt-1">{item.status === "new" ? "pending" : item.status}</p>
                  <div className="mt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => handleStatusUpdate(item._id, "accepted")}
                      disabled={processingId === item._id}
                      className="border border-black bg-black px-2.5 py-1 text-[10px] tracking-[0.1em] text-white transition hover:bg-transparent hover:text-black disabled:opacity-60"
                    >
                      ACCEPT
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatusUpdate(item._id, "rejected")}
                      disabled={processingId === item._id}
                      className="border border-black/30 bg-white px-2.5 py-1 text-[10px] tracking-[0.1em] text-black transition hover:border-black disabled:opacity-60"
                    >
                      REJECT
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatusUpdate(item._id, "pending")}
                      disabled={processingId === item._id}
                      className="border border-black/30 bg-white px-2.5 py-1 text-[10px] tracking-[0.1em] text-black transition hover:border-black disabled:opacity-60"
                    >
                      PENDING
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid gap-4 text-sm text-black/80 sm:grid-cols-2 lg:grid-cols-3">
                <Info label="Location" value={item.city} />
                <Info label="College" value={item.collegeName} />
                <Info label="Course" value={`${item.course} | Sem ${item.currentSemester}`} />
                <Info label="Year of Passing" value={item.yearOfPassing} />
                <Info label="Programming Level" value={item.programmingKnowledgeRating} />
                <Info label="Daily Hours" value={item.dailyHours} />
              </div>

              <div className="mt-4 space-y-2 text-sm text-black/80">
                <Info label="Primary Languages" value={item.primaryLanguages} />
                <Info label="Technologies" value={item.technologies} />
                <Info label="Worked on Project" value={item.workedOnProject} />
                <Info label="Project Description" value={item.projectDescription || "-"} />
                <Info label="Primary Goal" value={item.primaryGoal} />
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="border border-black/20 bg-white p-5 text-sm text-black/70">No applications found.</div>
      )}
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <p>
      <span className="font-semibold text-black">{label}:</span> {value}
    </p>
  );
}
