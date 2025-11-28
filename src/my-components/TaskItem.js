import React from "react";

function TaskItem({ task, setTaskStatus, removeTask }) {
  return (
    <li key={task.id} className={task.status ? "item-done" : ""}>
      <span className="label">{task.title}</span>
      <div className="actions">
        <input
          type="checkbox"
          className="btn-action btn-action-done"
          checked={task.status}
          onChange={(event) => setTaskStatus(task.id, event.target.checked)}
        ></input>
        <button
          className="btn-action btn-action-delete"
          onClick={() => removeTask(task.id)}
        >
          ✖
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
