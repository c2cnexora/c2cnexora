import { useState } from "react";
import { createTask } from "../../services/taskService";

export default function CreateTask() {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [form, setForm] = useState({
    title: "",
    description: "",
    assignedTo: "",
    assignedBy: user.email,
    dueDate: "",
  });

  const handleSubmit = async () => {
    await createTask(form);
    alert("Task Created");
  };

  return (
    <div className="flex flex-col gap-3 max-w-md">
      <input
        placeholder="Title"
        onChange={(e) =>
          setForm({ ...form, title: e.target.value })
        }
        className="border p-2"
      />
      <input
        placeholder="Description"
        onChange={(e) =>
          setForm({ ...form, description: e.target.value })
        }
        className="border p-2"
      />
      <input
        placeholder="Assign To (user email)"
        onChange={(e) =>
          setForm({ ...form, assignedTo: e.target.value })
        }
        className="border p-2"
      />
      <input
        type="date"
        onChange={(e) =>
          setForm({ ...form, dueDate: e.target.value })
        }
        className="border p-2"
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white p-2"
      >
        Create Task
      </button>
    </div>
  );
}