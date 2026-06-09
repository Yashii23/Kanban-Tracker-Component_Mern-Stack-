import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [taskText, setTaskText] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!taskText.trim()) return;

    const newTask = {
      id: Date.now(),
      text: taskText,
      status: "Todo",
    };

    setTasks([...tasks, newTask]);
    setTaskText("");
  };

  const moveTask = (id, newStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  };

  const editTask = (id) => {
    const updatedText = prompt("Edit Task");

    if (!updatedText) return;

    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, text: updatedText }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const columns = ["Todo", "In Progress", "Completed"];

  return (
    <div className="container">
      <h1>📌 Task Kanban Tracker</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter Task"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
        />

        <button onClick={addTask}>
          Add Task
        </button>
      </div>

      <div className="board">
        {columns.map((column) => (
          <div className="column" key={column}>
            <h2>
              {column} (
              {tasks.filter(
                (task) => task.status === column
              ).length}
              )
            </h2>

            {tasks
              .filter((task) => task.status === column)
              .map((task) => (
                <div className="card" key={task.id}>
                  <p>{task.text}</p>

                  <div className="btn-group">
                    <button
                      onClick={() => editTask(task.id)}
                    >
                      ✏️ Edit
                    </button>

                    <button
                      onClick={() => deleteTask(task.id)}
                    >
                      🗑 Delete
                    </button>

                    {column === "Todo" && (
                      <button
                        onClick={() =>
                          moveTask(task.id, "In Progress")
                        }
                      >
                        ▶ Start
                      </button>
                    )}

                    {column === "In Progress" && (
                      <button
                        onClick={() =>
                          moveTask(task.id, "Completed")
                        }
                      >
                        ✔ Complete
                      </button>
                    )}
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;