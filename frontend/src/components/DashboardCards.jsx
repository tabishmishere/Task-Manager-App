import { useEffect, useState } from "react";
import { getDashboardStats } from "../api/getDashboardStats";

const DashboardCards = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getDashboardStats().then(setStats);
  }, []);

  if (!stats) return <p>Loading...</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="p-6 rounded-xl border bg-white shadow">
        <p className="text-xl font-semibold">Total Tasks</p>
        <p className="text-4xl font-bold">{stats.total}</p>
      </div>

      <div className="p-6 rounded-xl border bg-white shadow">
        <p className="text-xl font-semibold">Completed</p>
        <p className="text-4xl font-bold text-green-500">{stats.completed}</p>
      </div>

      <div className="p-6 rounded-xl border bg-white shadow">
        <p className="text-xl font-semibold">Pending</p>
        <p className="text-4xl font-bold text-yellow-500">{stats.pending}</p>
      </div>
    </div>
  );
};

export default DashboardCards;
