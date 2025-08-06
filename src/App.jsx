import TodoItem from "./components/todoItem";
import "./App.css";
function App() {
  const todoList = [Sleeping, Learning, Playing, Watching];

  const todos = todoList.map((todo) => {
    return <TodoItem name={todo} />;
  });
  return (
    <div className="container">
      <input
        type="text"
        name="add-new-task"
        placeholder="Add new task"
        className="task-input"
      />
      <div>
        <TodoItem name="Sleeping" />
        <TodoItem name="Learning" />
        <TodoItem name="Play Basketball" />
      </div>
    </div>
  );
}
export default App;
