import { useEffect, useState } from "react";
import { getTasks, submitTask } from "../../services/taskService";

export default function Tasks() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [link, setLink] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await getTasks(user.email);
    setTasks(res.data);
  };

  const handleSubmit = async (taskId: string) => {
    await submitTask({ taskId, userId: user.email, link });
    alert("Submitted 🚀");
    fetchTasks();
  };

  return (
    <div>
      <h2 className="text-2xl mb-4">My Tasks</h2>

      {tasks.map((t) => (
        <div key={t._id} className="bg-white p-4 mb-3 shadow">
          <h3 className="font-bold">{t.title}</h3>
          <p>{t.description}</p>
          <p>Status: {t.status}</p>

          <input
            placeholder="GitHub Link"
            onChange={(e) => setLink(e.target.value)}
            className="border p-1 mt-2"
          />

          <button
            onClick={() => handleSubmit(t._id)}
            className="bg-green-600 text-white px-3 py-1 mt-2"
          >
            Submit
          </button>
        </div>
      ))}
    </div>
  );
}