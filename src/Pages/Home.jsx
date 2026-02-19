import React from 'react'
import Hero from '../Components/Hero'
import About from "../Components/About";
import Menu from '../Components/Menu';
import Reservation from '../Components/Reservation';
import Testimonial from '../Components/Testimonial';
import Contact from '../Components/Contact';


const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <Menu />
      <Reservation />
      <Testimonial />
      <Contact />
      
    </div>
  )
}

export default Home;
