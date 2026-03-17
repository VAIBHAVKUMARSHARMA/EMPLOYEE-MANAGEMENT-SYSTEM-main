import React from "react";

const AllTasks = ({ tasks }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="bg-dark-800/50 border border-dark-700/50 p-6 rounded-xl text-center text-gray-500">
        No tasks found.
      </div>
    );
  }

  return (
    <div className="bg-dark-800/50 backdrop-blur-sm border border-dark-700/50 p-6 rounded-xl shadow-xl overflow-hidden">
      <h2 className="text-xl font-bold mb-6 text-gray-200">Recent Tasks</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-dark-700/50 text-gray-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-4 py-3 rounded-l-lg">Task Title</th>
              <th className="px-4 py-3">Assignee</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 rounded-r-lg">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-700/50">
            {tasks.map((task) => (
              <tr key={task.id} className="hover:bg-dark-700/30 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-300">{task.title}</td>
                <td className="px-4 py-3 text-gray-400">{task.profiles?.first_name || 'Unassigned'}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium 
                    ${task.completed ? 'bg-green-500/20 text-green-400' : 
                      task.failed ? 'bg-red-500/20 text-red-400' : 
                      task.active ? 'bg-yellow-500/20 text-yellow-400' : 
                      'bg-blue-500/20 text-blue-400'}`}>
                    {task.completed ? 'Completed' : task.failed ? 'Failed' : task.active ? 'InProgress' : 'New'}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500 font-mono text-xs">{task.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllTasks;
