import React from 'react';
import { FaTasks, FaClock, FaSpinner, FaCheckCircle } from 'react-icons/fa';

const Statistics = ({ stats }) => {
  if (!stats) return null;

  const cards = [
    {
      title: 'Total',
      value: stats.total,
      icon: <FaTasks />,
      color: '#6366f1',
    },
    {
      title: 'En attente',
      value: stats.pending,
      icon: <FaClock />,
      color: '#fbbf24',
    },
    {
      title: 'En cours',
      value: stats.inProgress,
      icon: <FaSpinner />,
      color: '#3b82f6',
    },
    {
      title: 'Terminé',
      value: stats.completed,
      icon: <FaCheckCircle />,
      color: '#10b981',
    },
  ];

  return (
    <div className="statistics">
      {cards.map((card, index) => (
        <div key={index} className="stat-card" style={{ borderTopColor: card.color }}>
          <div className="stat-icon" style={{ color: card.color }}>
            {card.icon}
          </div>
          <div className="stat-content">
            <h3>{card.value}</h3>
            <p>{card.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Statistics;
