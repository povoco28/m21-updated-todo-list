import React from "react";

function AddTaskForm({ newTask, handleSubmit, handleTaskInput }) {
  return (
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
  );
}

export default AddTaskForm;
