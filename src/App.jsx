import { useState } from 'react';
import TodoItem from './components/TodoItem';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [timeline, setTimeline] = useState('');
  const [editIndex, setEditIndex] = useState(null);

  const handleAddOrEdit = () => {
    if (!title || !timeline) return;

    const newTask = { title, timeline };
    if (editIndex !== null) {
      const updated = [...tasks];
      updated[editIndex] = newTask;
      setTasks(updated);
      setEditIndex(null);
    } else {
      setTasks([...tasks, newTask]);
    }

    setTitle('');
    setTimeline('');
  };

  const handleEdit = (index) => {
    setTitle(tasks[index].title);
    setTimeline(tasks[index].timeline);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-4 border rounded shadow">
      <h1 className="text-2xl font-bold mb-4 text-center">📝 To-Do App</h1>
      <div className="flex flex-col gap-2 mb-4">
        <input
          type="text"
          placeholder="Task title"
          className="p-2 border rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="datetime-local"
          className="p-2 border rounded"
          value={timeline}
          onChange={(e) => setTimeline(e.target.value)}
        />
        <button
          className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
          onClick={handleAddOrEdit}
        >
          {editIndex !== null ? 'Update Task' : 'Add Task'}
        </button>
      </div>

      <div className="space-y-4">
        {tasks.length === 0 && <p className="text-gray-500 text-center">No tasks yet.</p>}
        {tasks.map((task, index) => (
          <TodoItem
            key={index}
            task={task}
            onEdit={() => handleEdit(index)}
            onDelete={() => handleDelete(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;



