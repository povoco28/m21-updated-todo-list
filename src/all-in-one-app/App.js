import React, { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([
    { id: "task_1", title: "Learn Javascript", status: 0 },
    { id: "task_2", title: "Code a todo list", status: 0 },
  ]);

  const [showIncomplete, setShowIncomplete] = useState(false);

  const [newTask, setNewTask] = useState("");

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

  const removeTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (newTask) {
      const task = {
        id: Date.now() /* Unique ID */,
        title: newTask,
        status: 0,
      };
      setTasks([...tasks, task]); /* Add new task in tasks list */
      setNewTask("");
    }
  };

  const handleTaskInput = (event) => {
    setNewTask(event.target.value);
  };

  const handleIncompleteCheck = (event) => {
    setShowIncomplete(event.target.checked);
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
                  checked={task.status ? true : false}
                  onChange={
                    (event) => setTaskStatus(task.id, event.target.checked) //To get task.id argument
                  }
                ></input>
                <button
                  className="btn-action btn-action-delete"
                  onClick={() => removeTask(task.id)} //To get task.id argument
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
          onChange={handleIncompleteCheck}
        ></input>
      </div>
      <form onSubmit={handleSubmit} className="form">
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

export default App;
