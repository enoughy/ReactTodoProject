import { useState } from "react";
import type { Task } from "../../../types/task";
import "./task-container.css";
import { TaskItem } from "../task/task-item";

export interface TaskContainerProps {
  taskListInit: Task[];
}

export function TaskContainer({ taskListInit }: TaskContainerProps) {
  const [newTaskText, setTask] = useState("");
  const [taskIndex, setTaskIndex] = useState(0);
  const [taskList, setTaskList] = useState(taskListInit);

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const newTask: Task = {
      id: taskIndex,
      taskText: newTaskText,
      isDone: false,
    };
    setTaskList([...taskList, newTask]);
    setTaskIndex(taskIndex + 1);
    setTask("");
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setTask(e.target.value);
  }
  function handleDelete(id: number) {
    setTaskList(taskList.filter((task) => task.id !== id));
    console.log("handleDelete");
  }
  return (
    <div className="task-container">
      {taskList.map((task) => (
        <TaskItem {...task} deleteTrig={handleDelete}></TaskItem>
      ))}
      <form className="add-task" onSubmit={handleSubmit}>
        <input value={newTaskText} onChange={handleChange} />
        <button>Add</button>
      </form>
    </div>
  );
}
