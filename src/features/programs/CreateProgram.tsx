import { useState } from "react";
import { createProgram } from "../../services/programService";

export default function CreateProgram() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    duration: "",
  });

  const handleSubmit = async () => {
    await createProgram(form);
    alert("Program Created");
  };

  return (
    <div className="max-w-md flex flex-col gap-3">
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
        placeholder="Duration"
        onChange={(e) =>
          setForm({ ...form, duration: e.target.value })
        }
        className="border p-2"
      />

      <button
        onClick={handleSubmit}
        className="bg-green-600 text-white p-2"
      >
        Create Program
      </button>
    </div>
  );
}