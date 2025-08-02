import React from 'react';
import EmergencyCard from './EmergencyCard';

const Helplines = () => {
  return (
    <div>
      <h2>📞 Helplines</h2>
      <EmergencyCard
        title="National Helpline"
        description="24x7 assistance for emergencies"
        phoneNumber="112"
        address=""
      />
      <EmergencyCard
        title="Disaster Management Helpline"
        description="Support during natural disasters"
        phoneNumber="108"
        address=""
      />
    </div>
  );
};

export default Helplines;
