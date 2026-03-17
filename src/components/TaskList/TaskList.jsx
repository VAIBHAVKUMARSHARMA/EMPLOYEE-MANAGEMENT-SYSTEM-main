import React from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";

const TaskList = ({ tasks, updateTaskStatus }) => {
  if (!tasks || tasks.length === 0) {
    return <div className="text-gray-500 text-center py-10">No tasks assigned yet.</div>;
  }

  return (
    <div id="tasklist" className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10 pb-10">
      {tasks.map((task) => {
        if (task.active && !task.new_task) {
          return (
            <AcceptTask
              key={task.id}
              task={task}
              updateTaskStatus={updateTaskStatus}
            />
          );
        }
        if (task.new_task) {
          return (
            <NewTask
              key={task.id}
              task={task}
              updateTaskStatus={updateTaskStatus}
            />
          );
        }
        if (task.completed) {
          return <CompleteTask key={task.id} task={task} />;
        }
        if (task.failed) {
          return <FailedTask key={task.id} task={task} />;
        }
        return null;
      })}
    </div>
  );
};

export default TaskList;
