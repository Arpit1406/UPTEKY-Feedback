import React, { useState, useEffect } from 'react';
import './App.css';
import FeedbackForm from './components/FeedbackForm';
import FeedbackTable from './components/FeedbackTable';
import AnalyticsCards from './components/AnalyticsCards';
import { getFeedbacks, getStats, submitFeedback } from './services/api';

function App() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    averageRating: 0,
    positive: 0,
    negative: 0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const data = await getFeedbacks();
      setFeedbacks(data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch feedbacks. Please check if the backend is running.');
      console.error('Error fetching feedbacks:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const data = await getStats();
      setStats(data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
    fetchStats();
  }, []);

  const handleSubmitFeedback = async (feedbackData) => {
    try {
      setLoading(true);
      await submitFeedback(feedbackData);
      await fetchFeedbacks();
      await fetchStats();
      setError(null);
      return true;
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit feedback. Please try again.');
      console.error('Error submitting feedback:', err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Feedback Management Dashboard</h1>
        <p>Upteky Solution Pvt. Ltd.</p>
      </header>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="container">
        <div className="form-section">
          <FeedbackForm onSubmit={handleSubmitFeedback} loading={loading} />
        </div>

        <div className="analytics-section">
          <AnalyticsCards stats={stats} />
        </div>

        <div className="table-section">
          <FeedbackTable feedbacks={feedbacks} loading={loading} />
        </div>
      </div>
    </div>
  );
}

export default App;

