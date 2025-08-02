import React from 'react';
import EmergencyCard from './EmergencyCard.jsx';

const ReliefCentres = () => {
  return (
    <div>
      <h2>🏠 Relief Centers</h2>
      <EmergencyCard
        title="Community Relief Center"
        description="123 Relief Rd, Your City"
        phoneNumber="112"
        address="123 Relief Rd, Your City"
      />
      <EmergencyCard
        title="Temporary Shelter"
        description="456 Safe Haven St, Your City"
        phoneNumber="112"
        address="456 Safe Haven St, Your City"
      />
    </div>
  );
};

export default ReliefCentres;
