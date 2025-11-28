import React, { useState } from "react";

function AppMy2() {
  const [tasks, setTasks] = useState([
    { id: "task-1", title: "Task name 1", status: 0 },
    { id: "task-2", title: "Task name 2", status: 0 },
  ]);

  const [newTask, setNewTask] = useState("");

  const [showIncomplete, setShowIncomplete] = useState(false);

  const handleShowIncomplete = (event) => {
    setShowIncomplete(event.target.checked);
  };

  const removeTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const setTaskStatus = (taskId, isChecked) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === taskId) {
          return { ...task, status: isChecked ? 1 : 0 };
        }
        return task;
      })
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (newTask) {
      const task = {
        id: Date.now(),
        title: newTask,
        status: 0,
      };
      setTasks([...tasks, task]);
      setNewTask("");
    }
  };

  const handleTaskInput = (event) => {
    setNewTask(event.target.value);
  };

  return (
    <div className="container">
      <h1 className="title">
        Todo List
        <span>Get one item done at a time</span>
      </h1>
      <ul className="task-list">
        {tasks
          .filter((task) => (showIncomplete ? task.status !== 1 : true))
          .map((task) => (
            <li key={task.id} className={task.status ? "item-done" : ""}>
              <span className="label">{task.title}</span>
              <div className="actions">
                <input
                  type="checkbox"
                  className="btn-action btn-action-done"
                  checked={task.status}
                  onChange={(event) =>
                    setTaskStatus(task.id, event.target.checked)
                  }
                ></input>
                <button
                  className="btn-action btn-action-delete"
                  onClick={() => removeTask(task.id)}
                >
                  ✖
                </button>
              </div>
            </li>
          ))}
      </ul>
      <div className="filter-wrapper">
        <label htmlFor="filter" className="filter-label">
          Show incomplete tasks only
        </label>
        <input
          type="checkbox"
          id="filter"
          checked={showIncomplete}
          onChange={handleShowIncomplete}
        ></input>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="new-item">Add to the todo list</label>
        <input
          type="text"
          id="new-item"
          value={newTask}
          onChange={handleTaskInput}
        ></input>
        <button type="submit">ADD ITEM</button>
      </form>
    </div>
  );
}

export default AppMy2;
