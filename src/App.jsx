import TodoItem from "./components/todoItem";
import "./App.css";
import { useState } from "react";
function App() {
  const [todoList, setTodoList] = useState([
    { id: 1, name: "Sleeping" },
    { id: 2, name: "Learning" },
    { id: 3, name: "Playing" },
    { id: 4, name: "Watching" },
  ]);
  // const todoList = [
  //   { id: 1, name: "Sleeping" },
  //   { id: 2, name: "Learning" },
  //   { id: 3, name: "Playing" },
  //   { id: 4, name: "Watching" },
  // ];

  const todos = todoList.map((todo) => {
    return <TodoItem name={todo.name} key={todo.id} />;
  });

  return (
    <div className="container">
      <input
        type="text"
        name="add-new-task"
        placeholder="Add new task"
        className="task-input"
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            const value = e.target.value;
            console.log(value);
            setTodoList([
              ...todoList,
              { id: crypto.randomUUID(), name: value },
            ]);
          }
        }}
      />
      <div>{todos}</div>
    </div>
  );
}
export default App;
