import React, { useState } from "react";
import SettingsIcon from "@mui/icons-material/Settings";
import AddTaskFrom from "./components/AddTaskFrom";
import TaskList from "./components/TaskList";
import Timer from "./components/Timer";

function App() {
  const [selectedTasks, setSelectedTasks] = useState([]);
  console.log(selectedTasks);

  const handleSelectTask = (taskId, checked) => {
    setSelectedTasks((prev) =>
      checked ? [...prev, taskId] : prev.filter((id) => id !== taskId)
    );
  };
  return (
    <div className="app-container">
      <nav className="navbar">
        <h1 className="">Task Timer</h1>
        <SettingsIcon className="settings-icon" />
      </nav>

      <div className="content">
        <AddTaskFrom />
        <TaskList onSelectTask={handleSelectTask} />
      </div>

      {/* <Timer /> */}
    </div>
  );
}

export default App;
