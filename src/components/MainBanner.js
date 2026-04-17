import React, { useState, useEffect } from 'react';

function MainBanner() {
    const [offsetY, setOffsetY] = useState(0);

    const handleScroll = () => {
        setOffsetY(window.pageYOffset);
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <section className="main-banner">
            <div className="banner-bg">
                <img 
                    src="/images/main_banner_bg.png" 
                    alt="Taller artesanal" 
                    style={{ transform: `translateY(${offsetY * 0.4}px) scale(1.15)`, transition: 'transform 0.1s out' }} 
                />
                <div className="banner-overlay"></div>
            </div>
            
            <div className="banner-content">
                <h1>Tradición que se toca</h1>
                <p>Piezas exclusivas talladas y horneadas a mano con materiales <br/>100% orgánicos, listas para transformar tu espacio.</p>
                <a href="#coleccion" className="banner-btn" onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('coleccion').scrollIntoView({ behavior: 'smooth' });
                }}>
                    Ver Colección
                </a>
            </div>
        </section>
    );
}

export default MainBanner;
