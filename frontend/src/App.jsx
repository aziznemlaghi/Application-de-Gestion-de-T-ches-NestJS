import React, { useState, useEffect } from 'react';
import { tasksAPI } from './services/api';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm';
import Statistics from './components/Statistics';
import { FaPlus, FaFilter, FaSearch } from 'react-icons/fa';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({
    status: '',
    search: '',
  });

  useEffect(() => {
    fetchTasks();
    fetchStatistics();
  }, [filters]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await tasksAPI.getTasks(filters);
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      alert('Erreur lors du chargement des tâches');
    } finally {
      setLoading(false);
    }
  };

  const fetchStatistics = async () => {
    try {
      const response = await tasksAPI.getStatistics();
      setStatistics(response.data);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      await tasksAPI.createTask(taskData);
      setShowForm(false);
      fetchTasks();
      fetchStatistics();
      alert('✅ Tâche créée avec succès!');
    } catch (error) {
      console.error('Error creating task:', error);
      alert('❌ Erreur lors de la création de la tâche');
    }
  };

  const handleUpdateTask = async (taskData) => {
    try {
      await tasksAPI.updateTask(editingTask.id, taskData);
      setEditingTask(null);
      setShowForm(false);
      fetchTasks();
      fetchStatistics();
      alert('✅ Tâche mise à jour avec succès!');
    } catch (error) {
      console.error('Error updating task:', error);
      alert('❌ Erreur lors de la mise à jour');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche?')) {
      return;
    }

    try {
      await tasksAPI.deleteTask(taskId);
      fetchTasks();
      fetchStatistics();
      alert('✅ Tâche supprimée avec succès!');
    } catch (error) {
      console.error('Error deleting task:', error);
      alert('❌ Erreur lors de la suppression');
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await tasksAPI.updateTaskStatus(taskId, newStatus);
      fetchTasks();
      fetchStatistics();
    } catch (error) {
      console.error('Error updating status:', error);
      alert('❌ Erreur lors de la mise à jour du statut');
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 Gestionnaire de Tâches</h1>
        <p>Organisez et suivez vos tâches facilement</p>
      </header>

      <Statistics stats={statistics} />

      <div className="controls">
        <button 
          className="btn btn-primary"
          onClick={() => {
            setEditingTask(null);
            setShowForm(!showForm);
          }}
        >
          <FaPlus /> {showForm ? 'Annuler' : 'Nouvelle Tâche'}
        </button>

        <div className="filters">
          <div className="filter-group">
            <FaFilter />
            <select
              name="status"
              value={filters.status}
              onChange={handleFilterChange}
              className="filter-select"
            >
              <option value="">Tous les statuts</option>
              <option value="pending">📋 En attente</option>
              <option value="in_progress">🔄 En cours</option>
              <option value="completed">✅ Terminé</option>
            </select>
          </div>

          <div className="filter-group">
            <FaSearch />
            <input
              type="text"
              name="search"
              placeholder="Rechercher..."
              value={filters.search}
              onChange={handleFilterChange}
              className="search-input"
            />
          </div>
        </div>
      </div>

      {showForm && (
        <div className="form-container">
          <TaskForm
            initialTask={editingTask}
            onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
            onCancel={handleCancelForm}
          />
        </div>
      )}

      <div className="tasks-container">
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Chargement des tâches...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <h2>📭 Aucune tâche</h2>
            <p>Commencez par créer votre première tâche!</p>
          </div>
        ) : (
          <div className="tasks-grid">
            {tasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onStatusChange={handleStatusChange}
                onDelete={handleDeleteTask}
                onEdit={handleEdit}
              />
            ))}
          </div>
        )}
      </div>

      <footer className="app-footer">
        <p>© 2026 Task Management App - Powered by NestJS & React</p>
      </footer>
    </div>
  );
}

export default App;
