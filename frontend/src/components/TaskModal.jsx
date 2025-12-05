import { useState } from "react";

const TaskModal = ({ open, onClose }) => {
  if (!open) return null;

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Low",
    dueDate: "",
  });

  const handleCreate = () => {
    if (!form.title.trim()) {
      alert("Task title is required");
      return;
    }
    if (!form.dueDate) {
      alert("Please select a due date");
      return;
    }

    console.log("Task Created:", form);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-xl">
        <h2 className="text-xl font-semibold mb-4 text-gray-900">Create New Task</h2>

        <div className="space-y-4">

          {/* Task Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Task Title</label>
            <input
              type="text"
              className="w-full border rounded-lg px-3 py-2 mt-1 bg-gray-50 focus:ring-2 focus:ring-blue-400"
              placeholder="Enter task title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              rows="3"
              className="w-full border rounded-lg px-3 py-2 mt-1 bg-gray-50 focus:ring-2 focus:ring-blue-400"
              placeholder="Task details..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            ></textarea>
          </div>

          {/* Priority */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Priority</label>
            <select
              className="w-full border rounded-lg px-3 py-2 mt-1 bg-gray-50 focus:ring-2 focus:ring-blue-400"
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          {/* Due Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Due Date</label>
            <input
              type="date"
              className="w-full border rounded-lg px-3 py-2 mt-1 bg-gray-50 focus:ring-2 focus:ring-blue-400"
              onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded-lg text-gray-700 hover:bg-gray-300"
          >
            Cancel
          </button>

          <button
            onClick={handleCreate}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Create Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
