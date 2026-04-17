import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import MainBanner from './components/MainBanner';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import Hero3D from './components/Hero3D';
import SidebarCart from './components/SidebarCart';
import Checkout from './components/Checkout';
import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import './App.css'; 

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setIsExiting(true);
    }, 1800);
    
    const timer2 = setTimeout(() => {
      setIsLoading(false);
    }, 2600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <ThemeProvider>
      <ToastProvider>
        <CartProvider>
          <Cursor />
          {isLoading && <Preloader isExiting={isExiting} />}
          <Router>
            <div className="App">
              <Header />
              <SidebarCart />
              <Routes>
                <Route path="/" element={
                  <>
                    <MainBanner />
                    <Hero3D />
                    <ProductList />
                  </>
                } />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/checkout" element={<Checkout />} />
              </Routes>
            </div>
          </Router>
        </CartProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;