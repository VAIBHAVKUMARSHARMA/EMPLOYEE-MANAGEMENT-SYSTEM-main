import React from "react";

const StatisticsCard = ({ tasks }) => {
  const newTask = tasks.filter(t => t.new_task).length;
  const completed = tasks.filter(t => t.completed).length;
  const active = tasks.filter(t => t.active).length;
  const failed = tasks.filter(t => t.failed).length;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full">
      <div className="bg-blue-500/10 border border-blue-500/20 p-6 rounded-xl shadow-lg backdrop-blur-sm">
        <h2 className="text-4xl font-bold text-blue-500">{newTask}</h2>
        <p className="text-lg text-blue-400 font-medium">New Tasks</p>
      </div>
      <div className="bg-green-500/10 border border-green-500/20 p-6 rounded-xl shadow-lg backdrop-blur-sm">
        <h2 className="text-4xl font-bold text-green-500">{completed}</h2>
        <p className="text-lg text-green-400 font-medium">Completed</p>
      </div>
      <div className="bg-yellow-500/10 border border-yellow-500/20 p-6 rounded-xl shadow-lg backdrop-blur-sm">
        <h2 className="text-4xl font-bold text-yellow-500">{active}</h2>
        <p className="text-lg text-yellow-400 font-medium">Accepted</p>
      </div>
      <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-xl shadow-lg backdrop-blur-sm">
        <h2 className="text-4xl font-bold text-red-500">{failed}</h2>
        <p className="text-lg text-red-400 font-medium">Failed</p>
      </div>
    </div>
  );
};

export default StatisticsCard;