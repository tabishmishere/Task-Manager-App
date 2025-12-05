import { useEffect, useState } from "react";
import { getDashboardStats } from "../api/getDashboardStats";

const RecentTasksTable = () => {
  const [tasks, setTasks] = useState(null);

  useEffect(() => {
    getDashboardStats().then((stats) => {
      setTasks(stats.recentTasks);
    });
  }, []);

  if (!tasks) return <p>Loading...</p>;

  return (
    <table className="w-full">
      <thead>
        <tr className="border-b">
          <th>Title</th>
          <th>Status</th>
          <th>Priority</th>
          <th>Due Date</th>
        </tr>
      </thead>

      <tbody>
        {tasks.map((task) => (
          <tr key={task._id} className="border-b">
            <td>{task.title}</td>
            <td>{task.status}</td>
            <td>{task.priority}</td>
            <td>{task.dueDate?.split("T")[0] || "-"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default RecentTasksTable;
