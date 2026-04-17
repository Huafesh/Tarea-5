import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

function Header() {
    const { totalItems, toggleCart } = useCart();
    const { theme, toggleTheme } = useTheme();

    const handleLogoClick = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <header className="app-header">
            <Link to="/" className="logo-wrapper" onClick={handleLogoClick}>
                <i className='bx bx-leaf logo-icon'></i>
                <h1>Artesanías</h1>
            </Link>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <button className="theme-toggle" onClick={toggleTheme} aria-label="Cambiar tema" style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--color-text-dark)' }}>
                    <i className={theme === 'light' ? 'bx bx-moon' : 'bx bx-sun'}></i>
                </button>
                <button className="cart-button" aria-label="Carrito de compras" onClick={toggleCart}>
                    <i className='bx bx-shopping-bag'></i>
                    {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
                </button>
            </div>
        </header>
    );
}
export default Header;