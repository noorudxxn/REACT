import { useState } from "react";
import "./App.css";
import TaskList from "./TaskList";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState("Add a task to get started!");
  const [bgColor, setBgColor] = useState("white");

  function handleAddTask() {
    if (task.trim() !== "") {
      setTasks([...tasks, task]);
      setMessage(`Task added: ${task}!`);
      setTask("");
      setBgColor("lightblue");
    }
  }

  return (
    <div className="container mt-5">
      <div className="card p-4 mb-4">
        <h1 style={{ backgroundColor: bgColor }}>
          Task Planner
        </h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAddTask();
          }}
        >
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Enter task name"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button type="submit" className="btn btn-primary">
            Add Task
          </button>
        </form>

        <TaskList tasks={tasks} message={message} />
      </div>
    </div>
  );
}

export default App;