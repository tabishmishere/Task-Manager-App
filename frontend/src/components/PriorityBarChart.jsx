import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { getDashboardStats } from "../api/getDashboardStats";

const PriorityBarChart = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    getDashboardStats().then((stats) => {
      setData([
        { name: "Low", value: stats.priorityCount.Low },
        { name: "Medium", value: stats.priorityCount.Medium },
        { name: "High", value: stats.priorityCount.High },
      ]);
    });
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <ResponsiveContainer width="100%" height={230}>
      <BarChart data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default PriorityBarChart;
