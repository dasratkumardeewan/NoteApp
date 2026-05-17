// RenderTasks.jsx

import axios from "axios";
import { useState } from "react";

const RenderTasks = ({ tasks, setTasks, fetchTasks }) => {
  const [newTasks, setNewTasks] = useState();

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:7000/api/v1/tasks/delete/${id}`);

      setTasks((prev) => prev.filter((task) => task._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = async (task, id) => {
    const newTask = prompt("Enter Your New Description", task.description);

    try {
      if (!newTask) return;

      await axios.patch(
        `http://localhost:7000/api/v1/tasks/update/${id}`,
        {
          title: task.title,
          description: newTask,
        }
      );

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 px-4">
      <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
        Your Tasks
      </h2>

      <div className="grid gap-5">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="bg-white border border-gray-200 rounded-2xl p-5 shadow-md hover:shadow-xl transition duration-300"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-gray-800">
                  {task.title}
                </h3>

                <p className="text-gray-600 mt-2 leading-relaxed">
                  {task.description}
                </p>
              </div>
            </div>

            <div className="flex gap-3 mt-5">
              <button
                onClick={() => handleUpdate(task, task._id)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition duration-200"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(task._id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-200"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RenderTasks;