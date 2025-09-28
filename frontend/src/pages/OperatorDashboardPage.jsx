// /frontend/src/pages/OperatorDashboardPage.jsx
import React, { useState, useEffect } from 'react';
import { getMyRequests, markAsReserved } from '../services/apiService';

const OperatorDashboardPage = () => {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchRequests = () => {
    setIsLoading(true);
    getMyRequests()
      .then(response => {
        setRequests(response.data);
      })
      .catch(err => {
        console.error("Error fetching requests:", err);
        setError('No se pudieron cargar las solicitudes.');
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleReserve = (requestId) => {
    markAsReserved(requestId)
      .then(() => {
        fetchRequests();
      })
      .catch(err => {
        console.error("Error reserving request:", err);
        setError('No se pudo actualizar la solicitud.');
      });
  };

  if (isLoading) return <p className="loading-message">Cargando todas las solicitudes...</p>;

  return (
    <div>
      <div className="page-header">
        <h2>Panel del Operador</h2>
        <p>Aquí se listan todas las solicitudes de vuelo.</p>
      </div>

      {error && <p className="message message--error">{error}</p>}

      <table className="requests-table">
        <thead>
          <tr>
            <th>Usuario</th>
            <th>Destino</th>
            <th>Fecha de Viaje</th>
            <th>Estado</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {requests.map(req => (
            <tr key={req.id}>
              <td data-label="Usuario">{req.user}</td>
              <td data-label="Destino">{req.destination_name}</td>
              <td data-label="Fecha de Viaje">{req.travel_date}</td>
              <td data-label="Estado">
                <span className={`status-badge status-badge--${req.status.toLowerCase()}`}>
                  {req.status}
                </span>
              </td>
              <td data-label="Acción">
                {req.status === 'PENDING' ? (
                  <button
                    onClick={() => handleReserve(req.id)}
                    className="btn-primary"
                  >
                    Reservar
                  </button>
                ) : req.status === 'RESERVED' ? (
                  <span className="btn-reserved" disabled>
                    Reservado
                  </span>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OperatorDashboardPage;