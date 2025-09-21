import React from "react";
import SettingsIcon from "@mui/icons-material/Settings";
import AddTaskFrom from "./components/AddTaskFrom";
import TaskList from "./components/TaskList";
import Timer from "./components/Timer";

function App() {
  return (
    <div className="app-container">
      <nav className="navbar">
        <h1 className="">Task Timer</h1>
        <SettingsIcon className="settings-icon" />
      </nav>

      <div className="content">
        <AddTaskFrom />
        <TaskList />
      </div>

      <Timer />
    </div>
  );
}

export default App;
