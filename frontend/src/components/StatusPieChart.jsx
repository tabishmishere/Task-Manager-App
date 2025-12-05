import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { getDashboardStats } from "../api/getDashboardStats";

const COLORS = ["#00C49F", "#FF8042"];

const StatusPieChart = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    getDashboardStats().then((stats) => {
      setData([
        { name: "Completed", value: stats.completed },
        { name: "Pending", value: stats.pending },
      ]);
    });
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <ResponsiveContainer width="100%" height={230}>
      <PieChart>
        <Pie data={data} dataKey="value" outerRadius={80}>
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default StatusPieChart;
