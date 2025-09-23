import React from "react";
import TaskCard from "./TaskCard";
import useLocalStorage from "../hooks/useLocalStorage";

function TaskList({onSelectTask}) {
  const [tasks] = useLocalStorage("tasks", []);

  return (
    <div className="task-list">
      {tasks.length > 0 ? (
        tasks.map((task, index) => (
          <TaskCard onSelectTask={onSelectTask} task={task} key={task.id || index} />
        ))
      ) : (
        <p className="no-text">Hozircha tasklar yo‘q</p>
      )}
    </div>
  );
}

export default TaskList;
