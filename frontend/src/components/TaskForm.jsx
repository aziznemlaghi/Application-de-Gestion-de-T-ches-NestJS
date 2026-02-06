import React, { useState, useEffect } from 'react';

const TaskForm = ({ initialTask, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'pending',
    dueDate: '',
    priority: 1,
  });

  useEffect(() => {
    if (initialTask) {
      setFormData({
        title: initialTask.title || '',
        description: initialTask.description || '',
        status: initialTask.status || 'pending',
        dueDate: initialTask.dueDate ? initialTask.dueDate.split('T')[0] : '',
        priority: initialTask.priority || 1,
      });
    }
  }, [initialTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'priority' ? parseInt(value) : value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h2>{initialTask ? '✏️ Modifier la tâche' : '➕ Nouvelle tâche'}</h2>

      <div className="form-group">
        <label htmlFor="title">Titre *</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          placeholder="Titre de la tâche"
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          placeholder="Description détaillée..."
          rows="4"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="status">Statut</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="pending">📋 En attente</option>
            <option value="in_progress">🔄 En cours</option>
            <option value="completed">✅ Terminé</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="priority">Priorité</label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="1">1 - Très basse</option>
            <option value="2">2 - Basse</option>
            <option value="3">3 - Moyenne</option>
            <option value="4">4 - Haute</option>
            <option value="5">5 - Très haute</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="dueDate">Date d'échéance</label>
        <input
          type="date"
          id="dueDate"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {initialTask ? 'Mettre à jour' : 'Créer'}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Annuler
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
