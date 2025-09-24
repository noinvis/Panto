import { memo } from 'react';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import Hero from './pages/hero/Hero';
import Choose from './pages/choose/Choose';
import Products from './pages/products/Products';
import Experiences from './pages/experiences/Experiences';
import Testimonials from './pages/testimonials/Testimonials';

const App = () => {
  return (
    <div>
      <Header/>
      <main>
        <Hero/>
        <Choose/>
        <Products/>
        <Experiences/>
        <Testimonials/>
      </main>
      <Footer/>
    </div>
  );
};

export default memo(App);