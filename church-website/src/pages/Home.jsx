import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Events from '../components/Events';
import Staff from '../components/Staff';
import ContactInfo from '../components/ContactInfo';
import AboutUsSnapshot from '../components/AboutUsSnapshot';
import HeroSlider from '../components/HeroSlider';
import QuoteMarquee from '../components/QuoteMarquee';
import PlanVisit from './PlanVisit';
import SermonsPage from './SermonsPage';
import GalleryPage from './GalleryPage';
const Home = () => {
  return (
    <>
      <Hero />
      <AboutUsSnapshot />
      <Services />
      <Events />
      
      <HeroSlider />
      <Staff />
      <QuoteMarquee />
      <GalleryPage/>
      <PlanVisit/>
      <SermonsPage/>
      {/* <ContactInfo /> */}
    </>
  );
};

export default Home;