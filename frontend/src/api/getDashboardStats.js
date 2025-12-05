import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

export const getDashboardStats = async () => {
  const res = await axios.get(API_URL);

  // Handle both response formats
  const tasks = Array.isArray(res.data) ? res.data : res.data.tasks || [];

  const total = tasks.length;

  const completed = tasks.filter((t) => t.status === "Completed").length;
  const pending = tasks.filter((t) => t.status === "Pending").length;

  const priorityCount = {
    Low: tasks.filter((t) => t.priority === "Low").length,
    Medium: tasks.filter((t) => t.priority === "Medium").length,
    High: tasks.filter((t) => t.priority === "High").length,
  };

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return {
    total,
    completed,
    pending,
    priorityCount,
    recentTasks,
  };
};
