function TodoItem({ task, onEdit, onDelete }) {
  return (
    <div className="p-3 border rounded flex justify-between items-center">
      <div>
        <h3 className="font-semibold">{task.title}</h3>
        <p className="text-sm text-gray-600">⏰ {new Date(task.timeline).toLocaleString()}</p>
      </div>
      <div className="space-x-2">
        <button className="text-blue-600" onClick={onEdit}>Edit</button>
        <button className="text-red-600" onClick={onDelete}>Delete</button>
      </div>
    </div>
  );
}

export default TodoItem;
