
import React from 'react';
import '../style/service.css';
import {useNavigate} from 'react-router-dom'

const Service = () => {
 const navigate = useNavigate()
  


  return (
    <div className="service">

      <div className="service-header">
        <h1>Our Services</h1>
        <p>We Provide The Best Car Services</p>
      </div>

      <div className="service-container">
        <div className="service-card">

          <h1>🚗</h1>

          <h2>Car Sales</h2>

          <p>e provide new and luxury cars at the best prices.</p>
         <button onClick={()=>navigate('/CarSales')} >Read More</button>


        </div>

        <div className="service-card">

          <h1>🔧</h1>

          <h2>Car Repair</h2>

          <p>We provide professional car repair and maintenance services.</p>
          <button onClick={()=>navigate('/CarRepair')}>Read More</button>


        </div>


        <div className="service-card">

          <h1>🚿</h1>

          <h2>Car Washing</h2>

          <p>We provide quality car washing and cleaning services.</p>
         <button onClick={()=>navigate('/CarWash')} >Read More</button>


        </div>

        <div className="service-card">

          <h1>🏎️</h1>

          <h2>Test Drive</h2>

          <p>Take a test drive and experience your dream car</p>
          <button onClick={()=>navigate('/CarTest')}>Read More</button>


        </div>

        <div className="service-card">

          <h1>📞</h1>

          <h2>Customer Support</h2>

          <p>Our team is always ready to help our customers.</p>
          <button onClick={()=>navigate('/CustomerSupport')} >Read More</button>

        </div>


      </div>

    </div>
  );
};

export default Service;
