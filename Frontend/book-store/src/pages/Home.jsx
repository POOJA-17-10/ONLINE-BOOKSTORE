import React from 'react';
import Header from "../components/common/Header.jsx";
import HomepageImage from '../images/HomepageImage.jpg';
import HomePageCSS from '../styles/HomePageCSS.css';

function Home() {
  return (
    <div className='Home-Page'>
      <Header />
      <section className='HomePageImage'>
       <img src={HomepageImage} alt="HomePageImage" className="hero-image" />
      </section>
      </div>
  )
}

export default Home;