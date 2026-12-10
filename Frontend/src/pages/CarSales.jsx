import React from 'react'
import '../style/carsales.css';

import { useNavigate } from 'react-router-dom';


const CarSales = () => {

  const navigate = useNavigate();
  const cars = [
    {
      id: 1,
      name: 'BMW M4',
      brand: 'BMW',
      price: '₹1.50 Crore',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600'
    },
    {
      id: 2,
      name: 'Audi A6',
      brand: 'Audi',
      price: '₹70 Lakh',
      image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600'
    },
    {
      id: 3,
      name: 'Mercedes C-Class',
      brand: 'Mercedes',
      price: '₹65 Lakh',
      image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600'
    },
    {
      id: 4,
      name: 'Toyota Fortuner',
      brand: 'Toyota',
      price: '₹45 Lakh',
      image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600'
    },
    {
      id: 5,
      name: 'Range Rover',
      brand: 'Land Rover',
      price: '₹2 Crore',
      image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600'
    },
    {
      id: 6,
      name: 'Porsche 911',
      brand: 'Porsche',
      price: '₹2.5 Crore',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600'
    }
  ];

 
  return (
    <div className="sales-page">

      <h2 className="section-title">Available Cars</h2>

      <div className="car-container">

        
         {cars.map((car) => (

            <div className="car-card" key={car.id}>

              <img src={car.image} alt={car.name} />

              <div className="car-info">
                <h2>{car.name}</h2>
                <p>{car.brand}</p>

                <h3>{car.price}</h3>

                <button onClick={() => navigate('/CarBook')}>
                  Buy Now
                </button>
              </div>

            </div>

          ))}
       
     

      </div>

    </div>
  );
};

export default CarSales;
