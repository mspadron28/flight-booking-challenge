import React, { useState, useEffect } from 'react';
import { getDestinations, createFlightRequest } from '../services/apiService';

const FlightRequestForm = ({ onNewRequest }) => {
  const [destinations, setDestinations] = useState([]);
  const [selectedDestination, setSelectedDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    getDestinations()
      .then(response => {
        setDestinations(response.data);
        if (response.data.length > 0) {
          setSelectedDestination(response.data[0].id);
        }
      })
      .catch(error => console.error("Error fetching destinations:", error));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await createFlightRequest(selectedDestination, travelDate);
      setMessage('¡Solicitud de vuelo creada con éxito!');
      setTravelDate('');
      if (onNewRequest) {
        onNewRequest();
      }
    } catch (error) {
      console.error("Error creating flight request:", error);
      setMessage('Error al crear la solicitud.');
    }
  };

  return (
    <div className="form-container">
      <h3 className="form-title">Crear Nueva Solicitud de Vuelo</h3>
      <form onSubmit={handleSubmit} className="flight-request-form">
        <div className="form-group">
          <label htmlFor="destination" className="form-label">Destino:</label>
          <select
            id="destination"
            className="form-input form-select"
            value={selectedDestination}
            onChange={(e) => setSelectedDestination(e.target.value)}
            required
          >
            {destinations.map(dest => (
              <option key={dest.id} value={dest.id}>{dest.name}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="travelDate" className="form-label">Fecha de Viaje:</label>
          <input
            type="date"
            id="travelDate"
            className="form-input"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn-primary">Enviar Solicitud</button>
        {message && (
          <p className={message.includes('éxito') ? 'success-message' : 'error-message'}>
            {message}
          </p>
        )}
      </form>
    </div>
  );
};

export default FlightRequestForm;