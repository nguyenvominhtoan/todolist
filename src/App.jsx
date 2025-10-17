import TodoItem from "./components/todoItem";
import "./App.css";
import { useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import FilterPanel from "./components/FilterPanel";
function App() {
  const [showSidebar, setShowSidebar] = useState(false);
  const [activeTodoItemId, setActiveTodoItem] = useState();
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
  const handleTodoItemClick = (TodoId) => {
    setShowSidebar(true);
    setActiveTodoItem(TodoId);
  };
  const activeTodoItem = todoList.find((todo) => todo.id === activeTodoItemId);

  const handleTodoItemChange = (newTodo) => {
    const newTodoList = todoList.map((todo) => {
      if (todo.id === newTodo.id) {
        return newTodo;
      }
      return todo;
    });
    setTodoList(newTodoList);
  };
  const todos = todoList.map((todo) => {
    return (
      <TodoItem
        id={todo.id}
        name={todo.name}
        key={todo.id}
        isImportant={todo.isImportant}
        isComplete={todo.isCompleted}
        handleCompleteCheckboxChange={handleCompleteCheckboxChange}
        handleTodoItemClick={handleTodoItemClick}
      />
    );
  });
  const inputRef = useRef();
  return (
    <div className="main-content">
      <FilterPanel />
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
                {
                  id: crypto.randomUUID(),
                  name: value,
                  isCompleted: false,
                  isImportant: false,
                },
              ]);
              inputRef.current.value = "";
            }
          }}
        />
        <div>{todos}</div>
      </div>
      {showSidebar && (
        <Sidebar
          key={activeTodoItemId}
          TodoItem={activeTodoItem}
          handleTodoItemChange={handleTodoItemChange}
          setShowSidebar={setShowSidebar}
        />
      )}
    </div>
  );
}
export default App;
