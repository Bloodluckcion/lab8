import { useState, useEffect } from 'react';
import AddTaskForm from './components/AddTaskForm';
import ToDoList from './components/ToDoList';
import './App.css';

export default function App() {
  // Загрузка задач из localStorage при первом рендере
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Сохранение задач в localStorage при каждом изменении
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Добавить задачу
  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text: text
    };
    setTasks([...tasks, newTask]);
  };

  // Удалить задачу
  const removeTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Очистить все задачи
  const clearAll = () => {
    if (window.confirm('Удалить все задачи?')) {
      setTasks([]);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>📝 Мои задачи</h1>
        <p>Простой ToDo менеджер на React</p>
      </header>

      <main className="main">
        <AddTaskForm addTask={addTask} />
        
        <div className="stats">
          <span>Всего задач: {tasks.length}</span>
          {tasks.length > 0 && (
            <button onClick={clearAll} className="clear-button">
              🗑️ Очистить всё
            </button>
          )}
        </div>

        <ToDoList tasks={tasks} removeTask={removeTask} />
      </main>
    </div>
  );
}