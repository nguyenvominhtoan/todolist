import TodoItem from "./components/todoItem";
import "./App.css";
import { useRef, useState } from "react";
function App() {
  const [todoList, setTodoList] = useState([
    { id: 1, name: "Sleeping", isImportant: false, isCompleted: true },
    { id: 2, name: "Learning", isImportant: true, isCompleted: false },
    { id: 3, name: "Playing", isImportant: false, isCompleted: false },
    { id: 4, name: "Watching", isImportant: false, isCompleted: false },
  ]);
  const handleCompleteCheckboxChange = (todoId) => {
    const newTodoList = todoList.map((todo) => {
      if (todo.id === todoId) {
        return { ...todo, isCompleted: !todo.isCompleted };
      }
      return todo;
    });
    setTodoList(newTodoList);
  };
  const inputRef = useRef();

  const todos = todoList.map((todo) => {
    return (
      <TodoItem
        id={todo.id}
        name={todo.name}
        key={todo.id}
        isImportant={todo.isImportant}
        isComplete={todo.isCompleted}
        handleCompleteCheckboxChange={handleCompleteCheckboxChange}
      />
    );
  });

  return (
    <div className="container">
      <input
        ref={inputRef}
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
            inputRef.current.value = "";
          }
        }}
      />
      <div>{todos}</div>
    </div>
  );
}
export default App;
