import React, { useState } from 'react';
import FlightRequestForm from '../components/FlightRequestForm';
import MyRequestsList from '../components/MyRequestsList';

const DashboardPage = () => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleNewRequest = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Mi Panel</h2>
      <div className="dashboard-card">
        <FlightRequestForm onNewRequest={handleNewRequest} />
      </div>
      <hr className="dashboard-divider" />
      <div className="dashboard-card">
        <MyRequestsList refreshTrigger={refreshTrigger} />
      </div>
    </div>
  );
};

export default DashboardPage;