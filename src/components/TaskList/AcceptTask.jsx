import React from "react";

const AcceptTask = ({ task, updateTaskStatus }) => {
  return (
    <div className="flex-shrink-0 h-full w-full p-5 bg-yellow-500 rounded-xl shadow-lg hover:scale-[1.02] transition-transform duration-300">
      <div className="flex justify-between items-center">
        <h3 className="bg-red-600 text-sm px-3 py-1 rounded-md text-white font-medium shadow-sm">
          {task.priority || "Medium"}
        </h3>
        <span className="text-sm font-semibold text-gray-800 bg-white/30 px-2 py-1 rounded">{task.date}</span>
      </div>
      
      <h2 className="mt-5 text-2xl font-bold text-gray-900 leading-tight">{task.title}</h2>
      <p className="text-sm mt-3 text-gray-800 font-medium leading-relaxed">
        {task.description}
      </p>
      
      <div className="flex justify-between mt-auto pt-6 gap-3">
        <button 
          onClick={() => updateTaskStatus(task.id, { active: false, completed: true })}
          className="bg-green-600 w-full py-2 px-2 text-sm rounded-lg font-medium hover:bg-green-700 text-white shadow-md transition-colors"
        >
          Mark Completed
        </button>
        <button 
          onClick={() => updateTaskStatus(task.id, { active: false, failed: true })}
          className="bg-red-600 w-full py-2 px-2 text-sm rounded-lg font-medium hover:bg-red-700 text-white shadow-md transition-colors"
        >
          Mark Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
