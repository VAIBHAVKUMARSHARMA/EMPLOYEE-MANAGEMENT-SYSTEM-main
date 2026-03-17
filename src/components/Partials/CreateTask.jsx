import React, { useState } from "react";
import { supabase } from "../../utils/supabaseClient";
import { toast } from "react-hot-toast";
import { Loader2 } from "lucide-react";

const CreateTask = ({ employees, refreshData }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    assignedTo: "",
    category: "",
    priority: "Medium"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { title, description, date, assignedTo, category, priority } = formData;
      
      const { error } = await supabase.from('tasks').insert({
        title,
        description,
        date,
        assigned_to: assignedTo, // UUID of the employee
        category,
        priority,
        active: false,
        new_task: true,
        completed: false,
        failed: false
      });

      if (error) throw error;

      toast.success("Task created successfully");
      setFormData({
        title: "",
        description: "",
        date: "",
        assignedTo: "",
        category: "",
        priority: "Medium"
      });
      refreshData();
      
    } catch (error) {
      console.error("Error creating task:", error);
      toast.error("Failed to create task");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 p-6 rounded-xl shadow-xl">
      <h2 className="text-xl font-bold mb-6 text-gray-200">Create New Task</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">Task Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Redesign Homepage"
            required
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Detailed description of the task..."
            required
            rows="3"
            className="input-field resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Due Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. Design, Dev"
              required
              className="input-field"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Assign To</label>
            <select
              name="assignedTo"
              value={formData.assignedTo}
              onChange={handleChange}
              required
              className="input-field appearance-none"
            >
              <option value="">Select Employee</option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.first_name} ({emp.email})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Priority</label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="input-field appearance-none"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full flex justify-center items-center gap-2 mt-4"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          Create Task
        </button>
      </form>
    </div>
  );
};

export default CreateTask;
