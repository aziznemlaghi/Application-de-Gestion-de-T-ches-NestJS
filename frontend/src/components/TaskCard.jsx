import React from 'react';
import { FaTrash, FaEdit, FaClock, FaFlag } from 'react-icons/fa';

const TaskCard = ({ task, onStatusChange, onDelete, onEdit }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return '#fbbf24';
      case 'in_progress':
        return '#3b82f6';
      case 'completed':
        return '#10b981';
      default:
        return '#6b7280';
    }
  };

  const getPriorityColor = (priority) => {
    if (priority >= 4) return '#ef4444';
    if (priority >= 3) return '#f59e0b';
    return '#6b7280';
  };

  const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="task-card" style={{ borderLeft: `4px solid ${getStatusColor(task.status)}` }}>
      <div className="task-header">
        <h3>{task.title}</h3>
        <div className="task-actions">
          <button className="icon-btn edit-btn" onClick={() => onEdit(task)} title="Edit">
            <FaEdit />
          </button>
          <button className="icon-btn delete-btn" onClick={() => onDelete(task.id)} title="Delete">
            <FaTrash />
          </button>
        </div>
      </div>

      <p className="task-description">{task.description}</p>

      <div className="task-meta">
        {task.dueDate && (
          <div className="task-meta-item">
            <FaClock />
            <span>{formatDate(task.dueDate)}</span>
          </div>
        )}
        <div className="task-meta-item">
          <FaFlag style={{ color: getPriorityColor(task.priority) }} />
          <span>Priority: {task.priority}</span>
        </div>
      </div>

      <div className="task-footer">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          className="status-select"
          style={{ backgroundColor: getStatusColor(task.status) }}
        >
          <option value="pending">📋 En attente</option>
          <option value="in_progress">🔄 En cours</option>
          <option value="completed">✅ Terminé</option>
        </select>
        <small className="created-date">Créé le {formatDate(task.createdAt)}</small>
      </div>
    </div>
  );
};

export default TaskCard;
