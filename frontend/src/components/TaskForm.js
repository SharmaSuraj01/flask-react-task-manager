import React, { useState, useEffect } from 'react';
import { taskAPI } from '../services/api';

const TaskForm = ({ task, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending'
  });

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description,
        status: task.status
      });
    } else {
      setFormData({ title: '', description: '', status: 'pending' });
    }
  }, [task]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (task) {
        await taskAPI.updateTask(task.id, formData);
      } else {
        await taskAPI.createTask(formData);
      }
      setFormData({ title: '', description: '', status: 'pending' });
      onSave();
    } catch (error) {
      console.error('Error saving task:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3 style={{ marginBottom: '20px', color: '#2d3748' }}>
        {task ? '📝 Edit Task' : '➕ Add New Task'}
      </h3>
      
      <div className="form-group">
        <input
          type="text"
          name="title"
          placeholder="Enter task title..."
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>
      
      <div className="form-group">
        <textarea
          name="description"
          placeholder="Enter task description..."
          value={formData.description}
          onChange={handleChange}
          rows="3"
        />
      </div>
      
      <div className="form-group">
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="pending">🕰️ Pending</option>
          <option value="in_progress">⏳ In Progress</option>
          <option value="completed">✅ Completed</option>
        </select>
      </div>
      
      <div style={{ display: 'flex', gap: '12px' }}>
        <button type="submit" className="btn btn-primary">
          {task ? 'Update Task' : 'Create Task'}
        </button>
        
        {task && (
          <button type="button" onClick={onCancel} className="btn btn-secondary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;