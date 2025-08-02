import React from 'react';
import EmergencyCard from './EmergencyCard';

const Hospitals = () => {
  return (
    <div>
      <h2>🏥 Hospitals</h2>
      <EmergencyCard
        title="City General Hospital"
        description="789 Medical Rd, Your City"
        phoneNumber="112"
        address="789 Medical Rd, Your City"
      />
      <EmergencyCard
        title="24x7 Emergency Care"
        description="Open round-the-clock for emergencies"
        phoneNumber="112"
        address="Emergency Block, Your City"
      />
    </div>
  );
};

export default Hospitals;
