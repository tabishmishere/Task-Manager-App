import React from "react";

const TaskFilters = () => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border mt-6 flex flex-wrap gap-4">

      {/* Priority */}
      <select className="border rounded-lg px-3 py-2 text-sm bg-gray-50 focus:ring-2 focus:ring-blue-300">
        <option>All Priorities</option>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      {/* Status */}
      <select className="border rounded-lg px-3 py-2 text-sm bg-gray-50 focus:ring-2 focus:ring-blue-300">
        <option>All Status</option>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      {/* Date */}
      <input
        type="date"
        className="border rounded-lg px-3 py-2 text-sm bg-gray-50 focus:ring-2 focus:ring-blue-300"
      />
    </div>
  );
};

export default TaskFilters;
