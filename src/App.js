import React, { useState } from "react";
import Header from "./components/Header";
import TaskList from "./components/TaskList";
import AddTaskForm from "./components/AddTaskForm";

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
      <Header />
      <TaskList
        tasks={tasks}
        showIncomplete={showIncomplete}
        setTaskStatus={setTaskStatus}
        removeTask={removeTask}
        handleIncompleteCheck={handleIncompleteCheck}
      />
      <AddTaskForm
        newTask={newTask}
        handleSubmit={handleSubmit}
        handleTaskInput={handleTaskInput}
      />
    </div>
  );
}

export default App;
