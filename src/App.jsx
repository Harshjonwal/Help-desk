import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './AppRoutes.jsx';
import Navbar from './components/Navbar.jsx';
import Home from './components/Home.jsx';

function App() {
  return (
    <BrowserRouter>
      <Home />
      <Navbar />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
