// TaskInput.jsx

import { useEffect, useState } from "react";
import axios from "axios";
import RenderTasks from "./RenderTasks";

export default function TaskInput() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:7000/api/v1/tasks/getAll"
      );

      setTasks(res.data.message);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (title.trim() === "" || description.trim() === "") {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post(
        "http://localhost:7000/api/v1/tasks/create",
        {
          title,
          description,
        }
      );

      fetchTasks();

      setTitle("");
      setDescription("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-xl p-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Task Manager
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-5">
            <input
              type="text"
              placeholder="Enter task title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border border-gray-300 p-4 rounded-xl outline-none focus:ring-2 focus:ring-black"
            />

            <textarea
              placeholder="Enter task description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              className="border border-gray-300 p-4 rounded-xl outline-none resize-none focus:ring-2 focus:ring-black"
            />

            <button
              type="submit"
              className="bg-black hover:bg-gray-800 text-white py-3 rounded-xl font-semibold text-lg transition duration-300"
            >
              Add Task
            </button>
          </div>
        </form>
      </div>

      <RenderTasks
        tasks={tasks}
        setTasks={setTasks}
        fetchTasks={fetchTasks}
      />
    </div>
  );
}