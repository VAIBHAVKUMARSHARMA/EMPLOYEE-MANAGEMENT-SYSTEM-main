import React from "react";

const CompleteTask = ({ task }) => {
  return (
    <div className="flex-shrink-0 h-full w-full p-5 bg-green-500 rounded-xl shadow-lg hover:scale-[1.02] transition-transform duration-300">
      <div className="flex justify-between items-center">
        <h3 className="bg-red-600 text-sm px-3 py-1 rounded-md text-white font-medium shadow-sm">
          {task.priority}
        </h3>
        <span className="text-sm font-semibold text-gray-100 bg-white/20 px-2 py-1 rounded">{task.date}</span>
      </div>
      
      <h2 className="mt-5 text-2xl font-bold text-white leading-tight">{task.title}</h2>
      <p className="text-sm mt-3 text-green-100 font-medium leading-relaxed">
        {task.description}
      </p>
      
      <div className="mt-6">
        <button className="w-full bg-green-700/50 py-2 rounded-lg font-bold text-green-100 cursor-default border border-green-600/30">
          Completed
        </button>
      </div>
    </div>
  );
};

export default CompleteTask;
