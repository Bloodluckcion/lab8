export default function ToDoItem({ task, removeTask }) {
  return (
    <div className="todo-item">
      <span className="task-text">{task.text}</span>
      <button 
        onClick={() => removeTask(task.id)} 
        className="delete-button"
      >
        🗑️ Удалить
      </button>
    </div>
  );
}