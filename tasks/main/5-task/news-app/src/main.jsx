import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Header from './components/Header';
import Navbar from './components/Navbar';
import LatestNews from './components/LatestNews';
import FeaturedNews from './components/FeaturedNews';
import TrendingNews from './components/TrendingNews';
import VideoSection from './components/VideoSection';
import WorldNews from './components/WorldNews';
import TechBusiness from './components/TechBusiness';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <Navbar />
    <main className="container main-layout">
      <LatestNews />
      <FeaturedNews />
      <TrendingNews />
    </main>
    <VideoSection />
    <WorldNews />
    <TechBusiness />
    <Newsletter />
    <Footer />
  </StrictMode>,
);
