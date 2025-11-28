import React, { useState } from "react";
import Header from "./my-components/Header";
import TaskList from "./my-components/TaskList";
import NewTaskForm from "./my-components/NewTaskForm";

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
      <Header />
      <TaskList
        tasks={tasks}
        showIncomplete={showIncomplete}
        setTaskStatus={setTaskStatus}
        removeTask={removeTask}
        handleShowIncomplete={handleShowIncomplete}
      />
      <NewTaskForm
        handleSubmit={handleSubmit}
        newTask={newTask}
        handleTaskInput={handleTaskInput}
      />
    </div>
  );
}

export default AppMy2;
