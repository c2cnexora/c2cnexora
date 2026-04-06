import { useEffect, useState } from "react";
import { getPrograms, applyProgram } from "../../services/programService";

export default function Programs() {
  const [programs, setPrograms] = useState<any[]>([]);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    fetchPrograms();
  }, []);

  const fetchPrograms = async () => {
    const res = await getPrograms();
    setPrograms(res.data);
  };

  const handleApply = async (programId: string) => {
    await applyProgram({ userId: user.user._id, programId });
    alert("Applied 🚀");
  };

  return (
    <div>
      <h2 className="text-2xl mb-4">Programs</h2>

      <div className="grid gap-4">
        {programs.map((p) => (
          <div key={p._id} className="bg-white p-4 shadow rounded">
            <h3 className="text-xl font-bold">{p.title}</h3>
            <p>{p.description}</p>
            <p className="text-sm text-gray-500">{p.duration}</p>

            <button
              onClick={() => handleApply(p._id)}
              className="mt-2 bg-blue-600 text-white px-4 py-1"
            >
              Apply
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}