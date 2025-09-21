import React from "react";

function AddTaskFrom() {
  const handleAddTask = (e) => {
    console.log(e.target.value);
  };
  return (
    <div className="add-task">
      <h2>Add Task</h2>
      <input type="text" placeholder="Task name" />
      <input type="text" placeholder="Description" />
      <input onChange={handleAddTask} type="time" placeholder="Minutes" />
      <button className="add-btn">+ Add</button>
    </div>
  );
}

export default AddTaskFrom;
