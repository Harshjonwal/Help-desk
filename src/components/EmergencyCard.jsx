import React from 'react';
import './EmergencyCard.css';

const EmergencyCard = ({ title, description, phoneNumber, address }) => {
  return (
    <div className="card">
      <div className="card-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="card-actions">
        {phoneNumber && (
          <a href={`tel:${phoneNumber}`} className="btn call">
            {phoneNumber === '100' ? `Call 100` : 'Call'}
          </a>
        )}
        {address && (
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              address
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn map"
          >
            Map
          </a>
        )}
      </div>
    </div>
  );
};

export default EmergencyCard;
