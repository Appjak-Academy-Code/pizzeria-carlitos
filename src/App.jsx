import React, { useState } from 'react';
import Layout from './components/Layout';
import HeroSection from './components/HeroSection';
import PromotionsSection from './components/PromotionsSection';
import MenuSection from './components/MenuSection';
import LocationSection from './components/LocationSection';
import CartDrawer from './components/CartDrawer';
import TempuraGiftBanner from './components/TempuraGiftBanner';
import { CartProvider } from './context/CartContext';

function App() {
  const [menuViewMode, setMenuViewMode] = useState('grid');

  const handleViewMenu = () => {
    setMenuViewMode('list');
    setTimeout(() => {
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <CartProvider>
      <Layout>
        <HeroSection onViewMenu={handleViewMenu} />
        {/* <PromotionsSection /> */}
        <MenuSection viewMode={menuViewMode} setViewMode={setMenuViewMode} />
        <LocationSection />
        <CartDrawer />
        {/* <TempuraGiftBanner /> */}
      </Layout>
    </CartProvider>
  );
}

export default App;
