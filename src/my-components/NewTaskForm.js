import React from "react";

function NewTaskForm({ handleSubmit, newTask, handleTaskInput }) {
  return (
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
  );
}

export default NewTaskForm;
