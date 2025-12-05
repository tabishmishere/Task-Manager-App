import React from "react";
import { FiCalendar, FiFlag, FiCheckCircle } from "react-icons/fi";

const TaskCard = ({ title, description, priority, status, dueDate }) => {
  const priorityColor = {
    High: "bg-red-100 text-red-600 border-red-300",
    Medium: "bg-yellow-100 text-yellow-700 border-yellow-300",
    Low: "bg-green-100 text-green-700 border-green-300",
  };

  const statusColor = {
    Pending: "bg-gray-100 text-gray-700 border-gray-300",
    "In Progress": "bg-blue-100 text-blue-700 border-blue-300",
    Completed: "bg-green-100 text-green-700 border-green-300",
  };

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border hover:shadow-md transition-all">
      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>

      {/* Description */}
      <p className="text-gray-600 text-sm mt-1">{description}</p>

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-2 mt-4">

        {/* Priority */}
        <span className={`text-xs px-2 py-1 rounded-md border ${priorityColor[priority]}`}>
          <div className="flex items-center gap-1">
            <FiFlag className="text-xs" />
            {priority}
          </div>
        </span>

        {/* Status */}
        <span className={`text-xs px-2 py-1 rounded-md border ${statusColor[status]}`}>
          <div className="flex items-center gap-1">
            <FiCheckCircle className="text-xs" />
            {status}
          </div>
        </span>

        {/* Due Date */}
        <span className="text-xs px-2 py-1 rounded-md border bg-gray-50 text-gray-700 border-gray-300">
          <div className="flex items-center gap-1">
            <FiCalendar className="text-xs" />
            {dueDate}
          </div>
        </span>
      </div>
    </div>
  );
};

export default TaskCard;
