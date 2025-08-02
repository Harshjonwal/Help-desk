import React from 'react';
import EmergencyCard from './EmergencyCard';

const Police = () => {
  return (
    <div>
      <h2>👮‍♂️ Police</h2>
      <EmergencyCard
        title="Police Emergency"
        description="Call for immediate police assistance"
        phoneNumber="100"
        address=""
      />
      <EmergencyCard
        title="Local Police Station"
        description="123 Main St, Your City"
        phoneNumber="112"
        address="123 Main St, Your City"
      />
    </div>
  );
};

export default Police;
