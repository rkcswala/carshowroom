
import React, { useState } from 'react';
import '../style/home.css';
import Primarybtn from '../components/Primarybtn';
import Secondarybtn from '../components/Secondarybtn';
import Card from '../components/Card';

const Home = () => {

  const expolrebtn =()=>{
    document.getElementById('cars').scrollIntoView({
      behavior: 'smooth'
    })
  }


  return (
    <div className="home">

      <section className="hero" id="home">

        <div className="hero-content">
          <h4>DRIVE YOUR DREAM</h4>

          <h1>
            Premium Cars <br />
            for a <span>Better Tomorrow</span>
          </h1>

          <p>
            Explore the latest cars from top brands with
            the best price and unbeatable offers.
          </p>
          <Primarybtn title='Explore Cars' event={expolrebtn} />

        </div>

      </section>


      <section className="featured" id="cars">

        <h1>Our Featured Cars</h1>

        <div className="car-container">

          <Card />



        </div>

      </section>


    </div>
  );
};

export default Home;
