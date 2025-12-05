import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");
  const [status, setStatus] = useState("Pending");
  const [dueDate, setDueDate] = useState("");

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      console.log("Fetched tasks:", res.data);
      setTasks(Array.isArray(res.data) ? res.data : res.data.tasks || []);
    } catch (error) {
      console.error("Fetch Error:", error.message);
    }
  };

  // Add a new task
  const addTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      return alert("Please enter a task title");
    }

    try {
      const res = await axios.post(API_URL, {
        title,
        description,
        priority,
        status,
        dueDate,
      });

      console.log("Task Added:", res.data);
      setTitle("");
      setDescription("");
      setPriority("Low");
      setStatus("Pending");
      setDueDate("");
      fetchTasks();
    } catch (error) {
      console.error("Add Error:", error.message);
      alert("Failed to add task. Make sure backend is running on port 5000.");
    }
  };

  // Delete a task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTasks();
    } catch (error) {
      console.error("Delete Error:", error.message);
    }
  };

  // Toggle task status
  const toggleStatus = async (task) => {
    try {
      const newStatus = task.status === "Completed" ? "Pending" : "Completed";
      await axios.put(`${API_URL}/${task._id}`, { status: newStatus });
      fetchTasks();
    } catch (error) {
      console.error("Update Error:", error.message);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Task Manager</h1>

      {/* Form */}
      <form
        onSubmit={addTask}
        className="bg-white p-5 shadow-md rounded-lg grid grid-cols-1 md:grid-cols-5 gap-4"
      >
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-3 rounded-md focus:ring-2 focus:ring-blue-500 col-span-2"
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-3 rounded-md focus:ring-2 focus:ring-blue-500 col-span-2"
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="border p-3 rounded-md focus:ring-2 focus:ring-blue-500"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="border p-3 rounded-md focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-md col-span-5 md:col-span-1"
        >
          Add Task
        </button>
      </form>

      {/* Tasks List */}
      <div className="mt-8 space-y-4">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="bg-white p-5 shadow-md rounded-lg flex justify-between items-start"
          >
            <div>
              <h3
                className={`text-lg font-semibold ${
                  task.status === "Completed"
                    ? "line-through text-gray-400"
                    : "text-gray-800"
                }`}
              >
                {task.title}
              </h3>

              <p className="text-gray-600 mt-1">{task.description}</p>

              <div className="mt-2 text-sm text-gray-500 space-y-1">
                <p>
                  <span className="font-semibold">Priority:</span>{" "}
                  <span
                    className={`${
                      task.priority === "High"
                        ? "text-red-600"
                        : task.priority === "Medium"
                        ? "text-yellow-600"
                        : "text-green-600"
                    }`}
                  >
                    {task.priority}
                  </span>
                </p>

                <p>
                  <span className="font-semibold">Status:</span>{" "}
                  {task.status}
                </p>

                <p>
                  <span className="font-semibold">Due:</span>{" "}
                  {task.dueDate ? task.dueDate.split("T")[0] : "-"}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={() => toggleStatus(task)}
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded-md"
              >
                Toggle
              </button>

              <button
                onClick={() => deleteTask(task._id)}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md"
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

export default Tasks;
