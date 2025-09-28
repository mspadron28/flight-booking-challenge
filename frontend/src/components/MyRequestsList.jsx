// /frontend/src/components/MyRequestsList.jsx
import React, { useState, useEffect } from 'react';
import { getMyRequests } from '../services/apiService';

const MyRequestsList = ({ refreshTrigger }) => {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    getMyRequests()
      .then(response => {
        setRequests(response.data);
      })
      .catch(error => {
        console.error("Error fetching requests:", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [refreshTrigger]);

  if (isLoading) {
    return <p className="loading-message">Cargando tus solicitudes...</p>;
  }

  return (
    <div>
      <h2 className="page-title">Mis Solicitudes de Vuelo</h2>
      {requests.length === 0 ? (
        <p className="message--info">Aún no tienes solicitudes.</p>
      ) : (
        <div className="requests-grid">
          {requests.map(req => (
            <div key={req.id} className="card request-card">
              <div className="request-card__item">
                <span className="request-card__label">Destino:</span>
                <span>{req.destination_name}</span> {/* Corregido */}
              </div>
              <div className="request-card__item">
                <span className="request-card__label">Fecha:</span>
                <span>{req.travel_date}</span>
              </div>
              <div className="request-card__item">
                <span className="request-card__label">Estado:</span>
                {/* Lógica de clases BEM para el badge */}
                <span className={`status-badge status-badge--${req.status.toLowerCase()}`}>
                  {req.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyRequestsList;