// AppRoutes.jsx
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home.jsx';
import Ambulance from './components/Ambulance.jsx';
import Hospitals from './components/Hospitals.jsx';
import Helplines from './components/Helplines.jsx';
import ReliefCentres from './components/ReliefCentres.jsx';
import Police from './components/Police.jsx';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Police />} />
      <Route path="/ambulance" element={<Ambulance />} />
      <Route path="/hospitals" element={<Hospitals />} />
      <Route path="/helpline" element={<Helplines />} />
      <Route path="/relief-centers" element={<ReliefCentres />} />
    </Routes>
  );
};

export default AppRoutes;
