import React from "react";

const NewTask = ({ task, updateTaskStatus }) => {
  return (
    <div className="flex-shrink-0 h-full w-full p-5 bg-blue-500 rounded-xl shadow-lg hover:scale-[1.02] transition-transform duration-300">
      <div className="flex justify-between items-center">
        <h3 className="bg-red-600 text-sm px-3 py-1 rounded-md text-white font-medium shadow-sm">
          {task.priority}
        </h3>
        <span className="text-sm font-semibold text-gray-100 bg-white/20 px-2 py-1 rounded">{task.date}</span>
      </div>
      
      <h2 className="mt-5 text-2xl font-bold text-white leading-tight">{task.title}</h2>
      <p className="text-sm mt-3 text-blue-100 font-medium leading-relaxed">
        {task.description}
      </p>
      
      <div className="mt-6">
        <button 
          onClick={() => updateTaskStatus(task.id, { new_task: false, active: true })}
          className="bg-blue-600/50 w-full py-2.5 rounded-lg font-medium hover:bg-blue-700 text-white border border-blue-400/50 shadow-md backdrop-blur-sm transition-all"
        >
          Accept Task
        </button>
      </div>
    </div>
  );
};

export default NewTask;
