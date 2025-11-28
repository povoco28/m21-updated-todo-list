import React, { useState } from "react";

function AppMy() {
  const [tasks, setTasks] = useState([
    { id: "task_1", title: "Learn React JS", status: 1 },
    { id: "task_2", title: "Code a todo list", status: 0 },
  ]);

  const [newTask, setNewTask] = useState("");

  const [showIncomplete, setShowIncomplete] = useState(false);

  const handleRemoveTask = (taskId) => {
    setTasks(tasks.filter((task) => taskId !== task.id));
  };

  const handleNewTask = (event) => {
    setNewTask(event.target.value);
  };

  const setTaskStatus = (taskId, isChecked) => {
    setTasks(
      tasks.map((task) => {
        if (taskId === task.id) {
          return { ...task, status: isChecked ? 1 : 0 };
        }
        return task;
      })
    );
  };

  const handleShowIncomplete = (event) => {
    setShowIncomplete(event.target.checked);
  };

  function handleSubmit(event) {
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
  }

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
                  checked={task.status ? true : false}
                  onChange={(event) =>
                    setTaskStatus(task.id, event.target.checked)
                  }
                ></input>
                <button
                  className="btn-action btn-action-delete"
                  onClick={(event) => handleRemoveTask(task.id)}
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
          value={showIncomplete}
          onChange={handleShowIncomplete}
        ></input>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="new-item">Add to the todo list</label>
        <input
          type="text"
          id="new-item"
          value={newTask}
          onChange={handleNewTask}
        ></input>
        <button type="submit">ADD ITEM</button>
      </form>
    </div>
  );
}

export default AppMy;
