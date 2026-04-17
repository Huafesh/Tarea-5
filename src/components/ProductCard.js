import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {
    const { addToCart } = useCart();
    const cardRef = useRef(null);
    const [tiltStyle, setTiltStyle] = useState({});

    const handleAdd = (e) => {
        e.preventDefault(); 
        addToCart(product);
    };

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        
        // Calculate mouse position relative to the element (0 to 1)
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Maximum rotation angle in degrees
        const maxRotation = 10; 
        
        const rotateX = ((y - centerY) / centerY) * -maxRotation;
        const rotateY = ((x - centerX) / centerX) * maxRotation;
        
        setTiltStyle({
            transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
            transition: 'transform 0.1s ease',
            zIndex: 10
        });
    };

    const handleMouseLeave = () => {
        setTiltStyle({
            transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
            transition: 'transform 0.5s ease',
            zIndex: 1
        });
    };

    return (
        <div 
            className="product-card" 
            ref={cardRef} 
            onMouseMove={handleMouseMove} 
            onMouseLeave={handleMouseLeave}
            style={tiltStyle}
        >
            <Link to={`/product/${product.id}`}>
                <div className="card-image-wrapper">
                    <span className="card-category">{product.category}</span>
                    <img className="card-image" src={product.image} alt={product.name} />
                </div>
            </Link>
            <div className="card-content">
                <Link to={`/product/${product.id}`}>
                    <h3 className="card-title">{product.name}</h3>
                </Link>
                <p className="card-description">{product.description}</p>
                <div className="card-footer">
                    <span className="card-price">S/ {product.price.toFixed(2)}</span>
                    <button className="btn-add" onClick={handleAdd} aria-label="Añadir al carrito" title="Añadir al carrito">
                        <i className='bx bx-plus'></i>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductCard;
