import React from 'react';
import './App.css';

import { Routes, Route } from 'react-router-dom';

import AdminDashboard from './Dashboard';
import AddCar from './pages/Addcar';
import DumyAdmin from './Dumydashboard';
import Updatecar from './pages/Updatecar';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<DumyAdmin />} />

      <Route path="/dashboard" element={<AdminDashboard />} />

      <Route path="/Addcar" element={<AddCar />} />
      <Route path="/updatecar/:id" element={ <Updatecar/>} />
 
    
    </Routes>
  );
};

export default App;