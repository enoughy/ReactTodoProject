import "./App.css";
import { TaskContainer } from "./components/tasks/task-container/task-container";
import { Header } from "./layers/header/header";
import { MainContent } from "./layers/main-content/main-content";
import type { Task } from "./types/task";

let task1: Task = {
  name: "task1",
  id: 1,
  taskText: "task text 1",
  isDone: false,
};
let taskList: Task[] = [task1];

function App() {
  return (
    <>
      <Header />
      <MainContent>
        <TaskContainer taskListInit={taskList} />
      </MainContent>
    </>
  );
}

export default App;
