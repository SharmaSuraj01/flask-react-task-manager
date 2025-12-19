import React, { useState, useEffect } from 'react';
import { taskAPI } from '../services/api';
import TaskForm from './TaskForm';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await taskAPI.getTasks();
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await taskAPI.deleteTask(id);
        fetchTasks();
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
  };

  const handleSave = () => {
    setEditingTask(null);
    fetchTasks();
  };

  const getStatusClass = (status) => {
    return `task-status status-${status}`;
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Task Manager</h1>
        <p>Organize your work efficiently</p>
      </div>
      
      <div className="card">
        <TaskForm 
          task={editingTask} 
          onSave={handleSave} 
          onCancel={() => setEditingTask(null)} 
        />
      </div>
      
      <div>
        {tasks.length === 0 ? (
          <div className="empty-state">
            <h3>No tasks yet</h3>
            <p>Create your first task above to get started!</p>
          </div>
        ) : (
          tasks.map(task => (
            <div key={task.id} className="task-item">
              <div className="task-title">{task.title}</div>
              <div className="task-description">{task.description}</div>
              <div className={getStatusClass(task.status)}>
                {task.status.replace('_', ' ')}
              </div>
              <div className="task-actions">
                <button className="btn btn-primary" onClick={() => handleEdit(task)}>
                  Edit
                </button>
                <button className="btn btn-danger" onClick={() => handleDelete(task.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;