import { useState} from "react";
import { BsCheckCircleFill } from "react-icons/bs";
import { MdDelete } from "react-icons/md";
export default function TaskDisplay({ task, removeTask }) {
  const { taskName, taskTime } = task;
  const [isCompleted, setIsCompleted] = useState(false);

  function handleLineTrough() {
    if (isCompleted === false) setIsCompleted(true);
    else setIsCompleted(false);
  }

  function handleRemoveTask(taskName) {
    removeTask(taskName);
  }

 
  return (
    <div className="task-desplay">
      <div className="display">
        <p
          className={`task-name-display  ${isCompleted ? "completed" : "non-cpmoleted"}`}
        >
          {taskName}
        </p>

        <p className="task-time-display">{taskTime}</p>
      </div>

      <div className="task-btns">
        <button onClick={() => handleLineTrough()}>
          <BsCheckCircleFill
            style={{ color: "#00A36C" }}
            className="common-btn"
          />
        </button>
        <button onClick={() => handleRemoveTask(taskName)}>
          <MdDelete style={{ color: "#FF4433" }} className="common-btn" />
        </button>
      </div>
    </div>
  );
}
