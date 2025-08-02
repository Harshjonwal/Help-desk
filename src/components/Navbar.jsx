import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <div className="navbar">
      <NavLink to="/" className="nav-item">
        👮‍♂️ Police
      </NavLink>
      <NavLink to="/ambulance" className="nav-item">
        🚑 Ambulance
      </NavLink>
      <NavLink to="/hospitals" className="nav-item">
        🏥 Hospitals
      </NavLink>
      <NavLink to="/helpline" className="nav-item">
        📞 Helplines
      </NavLink>
      <NavLink to="/relief-centers" className="nav-item">
        🏠 Relief Centers
      </NavLink>
    </div>
  );
};

export default Navbar;
