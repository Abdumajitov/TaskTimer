import React, { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

function AddTaskForm() {
  const [allTasks, setAllTasks] = useLocalStorage("tasks", []);

  const [taskData, setTaskData] = useState({
    taskName: "",
    description: "",
    minutes: "",
  });

  const handleChange = (e) => {
    setTaskData({
      ...taskData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (!taskData.taskName) return;
    const newTasks = [...allTasks, taskData];
    setAllTasks(newTasks);

    setTaskData({ taskName: "", description: "", minutes: "" });
    window.location.reload();
  };

  return (
    <div className="add-task">
      <h2>Add Task</h2>
      <input
        onChange={handleChange}
        type="text"
        name="taskName"
        placeholder="Task name"
        value={taskData.taskName}
      />
      <input
        onChange={handleChange}
        type="text"
        name="description"
        placeholder="Description"
        value={taskData.description}
      />
      <input
        onChange={handleChange}
        name="minutes"
        type="time"
        value={taskData.minutes}
      />
      <button onClick={handleSubmit} className="add-btn">
        + Add
      </button>
    </div>
  );
}

export default AddTaskForm;
