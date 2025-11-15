import React from 'react';
import './AnalyticsCards.css';

const AnalyticsCards = ({ stats }) => {
  const { total, averageRating, positive, negative } = stats;

  const cards = [
    {
      title: 'Total Feedbacks',
      value: total,
      icon: '📊',
      color: '#667eea'
    },
    {
      title: 'Average Rating',
      value: averageRating > 0 ? averageRating.toFixed(1) : '0.0',
      icon: '⭐',
      color: '#ffc107'
    },
    {
      title: 'Positive (4+)',
      value: positive,
      icon: '👍',
      color: '#4caf50'
    },
    {
      title: 'Negative (<3)',
      value: negative,
      icon: '👎',
      color: '#f44336'
    }
  ];

  return (
    <div className="analytics-cards">
      <h2>Analytics</h2>
      <div className="cards-grid">
        {cards.map((card, index) => (
          <div key={index} className="analytics-card" style={{ borderTopColor: card.color }}>
            <div className="card-icon">{card.icon}</div>
            <div className="card-content">
              <div className="card-value">{card.value}</div>
              <div className="card-title">{card.title}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnalyticsCards;

