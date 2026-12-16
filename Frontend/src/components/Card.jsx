
import React, { useEffect, useState } from 'react'
import { CiStar } from "react-icons/ci";
import Secondarybtn from './Secondarybtn.jsx';
import { useNavigate } from 'react-router-dom';
import serverApi from '../serverapi.js'
const Card = () => {

  const navigate = useNavigate();

  const [cars,setcars] = useState([]);

  const cardetailsbtn = (id) => {
    navigate(`/car/${id}`);
  };

 const cardetails = async () => {
    try {
      const response = await fetch(`${serverApi}/showroomcar/getcardetails`, {
        method: 'GET',
      });
      const data = await response.json();
  
      
      setcars(data.addcardetails)
      
    } catch (error) {
      console.error('Error fetching car details:', error);
    }
  };

  useEffect(()=>{
    cardetails()
  },[])


  return (
    <>
      {cars.map((data) => (
        <div className="car-card" key={data.id}>

          <img src={data.image} alt={data.name} />

          <div className="car-details">

            <h2>{data.name}</h2>

            <p>{data.type}</p>

            <div className="car-bottom">

              <h3>{data.price}</h3>

              <Secondarybtn
                event={() => cardetailsbtn(data._id)} title='View Details →'
              />

            </div>

          </div>

        </div>
      ))}
    </>
  );
};

export default Card;
