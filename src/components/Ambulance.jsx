import React from 'react';
import EmergencyCard from './EmergencyCard';

const Ambulance = () => {
  return (
    <div>
      <h2>🚑 Ambulance</h2>
      <EmergencyCard
        title="Emergency Ambulance"
        description="Call for immediate ambulance service"
        phoneNumber="102"
        address=""
      />
      <EmergencyCard
        title="City Ambulance Service"
        description="456 Health Ave, Your City"
        phoneNumber="112"
        address="456 Health Ave, Your City"
      />
    </div>
  );
};

export default Ambulance;
