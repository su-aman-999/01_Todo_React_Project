import { useEffect, useState } from "react";
import "./Todo.css";
export default function TaskInput({ inputFormValue, setInputFormValue }) {
  const [inputValue, setInputValue] = useState("");

  function handleInputForm(e) {
    e.preventDefault();
    const isExit = inputFormValue.find((task) => task.taskName === inputValue);

    if (inputValue != "" && isExit === undefined) {
      const now = new Date();
      const task = {
        taskName: inputValue,
        taskTime: `${now.toLocaleDateString()} - ${now.toLocaleTimeString()}`,
      };
      setInputFormValue((prev) => [task, ...prev]);
    }

    setInputValue("");
  }

  function handleInput(e) {
    setInputValue(e.target.value);
  }

  return (
    <div className="todo-input">
      <form onSubmit={(e) => handleInputForm(e)}>
        <input
          type="text"
          placeholder="enter your task"
          value={inputValue}
          onInput={(e) => handleInput(e)}
        />
        <button onSubmit={(e) => handleInputForm(e)}>Add Task</button>
      </form>
    </div>
  );
}
