import { useState } from "react";
import "./task-item.css";

type TaskItemProp = {
  taskText: string;
  id: number;
  deleteTrig: (id: number) => void;
};

export function TaskItem({ taskText, id, deleteTrig }: TaskItemProp) {
  const [isDone, setDone] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setDone(e.target.checked);
  }

  return (
    <div className="task">
      <input
        className="checkbox"
        type="checkbox"
        checked={isDone}
        onChange={handleChange}
      ></input>
      <p
        className="text"
        style={{
          textDecorationLine: isDone ? "line-through" : "none",
        }}
      >
        {taskText}
      </p>
      <button className="delete" onClick={() => deleteTrig(id)}>
        X
      </button>
    </div>
  );
}
