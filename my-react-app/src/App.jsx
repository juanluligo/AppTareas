import { useState } from 'react'
import './index.css'

function App() {
  // Ahora cada tarea es un objeto
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Aprender React', completed: false },
    { id: 2, text: 'Ser exitoso en la vida', completed: true },
  ]); 
  const [newTaskText, setNewTaskText] = useState('');
  const [filter, setFilter] = useState('all'); 

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTaskText.trim() === '') return;

    const newTask = {
      id: Date.now(), 
      text: newTaskText,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setNewTaskText('');
  };

  // Función para marcar una tarea como completada o no
  const toggleTaskCompletion = (taskId) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  // Función para eliminar una tarea
  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  // Filtrar tareas según el filtro activo
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // 'all'
  });

  return (
    <main>
      <h1>Bienvenido a tu app web de tareas <br /> te servira para tu uso personal</h1>
      <form onSubmit={handleSubmit}> 
        <input 
          type="text" 
          placeholder="¿Qué necesitas hacer hoy?"
          value={newTaskText} 
          onChange={(e) => setNewTaskText(e.target.value)} 
        />
        <button type="submit" className="btn-primary">Agregar Tarea</button>
      </form>
      
      <section>
        <h2>Mis Tareas</h2>
        
        {/* Botones de filtro */}
        <div className="filter-buttons">
          <button 
            onClick={() => setFilter('all')}
            className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
          >
            Todas
          </button>
          <button 
            onClick={() => setFilter('active')}
            className={filter === 'active' ? 'filter-btn active' : 'filter-btn'}
          >
            Pendientes
          </button>
          <button 
            onClick={() => setFilter('completed')}
            className={filter === 'completed' ? 'filter-btn active' : 'filter-btn'}
          >
            Completadas
          </button>
        </div>

        <ul>
          {filteredTasks.map((task) => (
            <TodoItem 
              key={task.id} 
              task={task}
              onToggle={toggleTaskCompletion}
              onDelete={deleteTask}           
            />
          ))}
        </ul>
        {filteredTasks.length === 0 && (
          <div className="empty-state">
            <p>No hay tareas {filter === 'active' ? 'pendientes' : filter === 'completed' ? 'completadas' : ''}</p>
            <p>Agrega una nueva tarea que te lleve a ser millonario</p>
          </div>
        )}
      </section>
      
      <footer className="app-footer">
        <p>Desarrollado por las pamparas <strong>Juan Luligo - Eduardo Galvis </strong> </p>
      </footer>
    </main>
  );
}

// Actualizamos TodoItem para que reciba las nuevas props
function TodoItem({ task, onToggle, onDelete }) {
  return (
    <li className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <span className="todo-text">{task.text}</span>
      <div className="todo-buttons">
        <button 
          onClick={() => onToggle(task.id)}
          className={`btn-toggle ${task.completed ? 'completed' : 'pending'}`}
        >
          {task.completed ? 'Desmarcar' : 'Completar'}
        </button>
        <button 
          onClick={() => onDelete(task.id)}
          className="btn-delete"
        >
          Eliminar
        </button>
      </div>
    </li>
  );
}

export default App;
