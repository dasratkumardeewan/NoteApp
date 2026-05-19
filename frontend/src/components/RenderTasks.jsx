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
        "http://localhost:7000/api/v1/tasks/getAll",
        {
          withCredentials: true,
        },
      );

      setTasks(res.data.data);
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
      await axios.post("http://localhost:7000/api/v1/tasks/create", {
        title,
        description,
      });

      fetchTasks();
      setTitle("");
      setDescription("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-white py-14 px-6">
      <div className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-[2rem] shadow-2xl p-10 transition-all duration-500 hover:shadow-black/20 hover:-translate-y-1">
        <div className="mb-10 text-center">
          <h1 className="text-5xl font-bold tracking-tight text-black">
            Task Manager
          </h1>

          <p className="text-gray-500 text-lg mt-3">
            Stay organized and manage your workflow professionally
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-6">
            <div>
              <input
                type="text"
                placeholder="Enter task title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-gray-300 bg-gray-50 px-5 py-4 rounded-2xl text-black placeholder:text-gray-400 outline-none focus:border-black focus:ring-4 focus:ring-gray-200 transition-all duration-300"
              />
            </div>

            <div>
              <textarea
                placeholder="Enter task description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="5"
                className="w-full border border-gray-300 bg-gray-50 px-5 py-4 rounded-2xl text-black placeholder:text-gray-400 outline-none resize-none focus:border-black focus:ring-4 focus:ring-gray-200 transition-all duration-300"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white py-4 rounded-2xl font-semibold text-lg tracking-wide hover:bg-gray-900 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg"
            >
              Add Task
            </button>
          </div>
        </form>
      </div>

      <RenderTasks tasks={tasks} setTasks={setTasks} fetchTasks={fetchTasks} />
    </div>
  );
}