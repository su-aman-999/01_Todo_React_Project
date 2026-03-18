import { use, useState, useEffect } from "react";
import TaskClear from "./TaskClear";
import TaskDisplay from "./TaskDisplay";
import TaskInput from "./TaskInput";
import Time from "./Time";
import "./Todo.css";
export default function Todo() {
  const allTask = JSON.parse(localStorage.getItem("allTask")) || [];

  const [inputFormValue, setInputFormValue] = useState(allTask);

  useEffect(() => {
    const handleStorageChange = () => {
      const data = JSON.parse(localStorage.getItem("allTask")) || [];
      setInputFormValue(data);
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  function removeTask(remTask) {
    const newTasks = inputFormValue.filter((task) => task.taskName != remTask);
    setInputFormValue(newTasks);
    localStorage.setItem("allTask", JSON.stringify(inputFormValue));
  }

  useEffect(() => {
    localStorage.setItem("allTask", JSON.stringify(inputFormValue));
  }, [inputFormValue]);

  return (
    <main className="todo">
      <h1 className="todo-heading">Todo List</h1>

      <Time />

      <TaskInput
        inputFormValue={inputFormValue}
        setInputFormValue={setInputFormValue}
      />

      <div className="all-tasks-display">
        {inputFormValue.map((task) => (
          <TaskDisplay
            key={task.taskName}
            task={task}
            removeTask={removeTask}
          />
        ))}
      </div>

      <TaskClear setInputFormValue={setInputFormValue} />
    </main>
  );
}
