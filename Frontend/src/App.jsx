import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Service from './pages/Service';
import About from './pages/About';
import Contact from './pages/Contact';
import Cardetails from './pages/Cardetails';
import CarSales from './pages/CarSales';
import CarRepair from './pages/CarRepair';
import CarWash from './pages/CarWash';
import CarTest from './pages/CarTest';
import CustomerSupport from './pages/CustomerSupport';
import ContactDealer from './pages/ContactDealer';
import CarBook from './pages/CarBook';
import Washbook from './components/Washbook';


function App() {
  return (
    <>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/car/:id" element={<Cardetails />} />
        <Route path="/carsales" element={<CarSales />} />
        <Route path="/carRepair" element={<CarRepair />} />
        <Route path="/carwash" element={<CarWash />} />
        <Route path="/cartest" element={<CarTest />} />
        <Route path="/customersupport" element={<CustomerSupport />} />
        <Route path="/contactdealer" element={<ContactDealer />} />
        <Route path="/carbook" element={<CarBook />} />
        <Route path="/washbook" element={<Washbook />} />
        
        
      </Routes>
      <Footer/>
    </>
  );
}

export default App;