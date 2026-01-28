import ToDoItem from './ToDoItem';

export default function ToDoList({ tasks, removeTask }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p>📝 Задач пока нет. Добавьте первую задачу!</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {tasks.map((task) => (
        <ToDoItem 
          key={task.id} 
          task={task} 
          removeTask={removeTask} 
        />
      ))}
    </div>
  );
}