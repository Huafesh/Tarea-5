import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data';
import { useCart } from '../context/CartContext';

function ProductDetail() {
    const { id } = useParams();
    const { addToCart } = useCart();
    
    // Buscar producto por ID
    const product = products.find(p => p.id === id);

    if (!product) {
        return (
            <main className="main-content">
                <h2>Producto no encontrado</h2>
                <Link to="/" className="back-link">Volver al inicio</Link>
            </main>
        );
    }

    return (
        <main className="main-content">
            <div className="product-detail-container">
                <Link to="/" className="back-link">
                    <i className='bx bx-arrow-back'></i> Volver
                </Link>
                
                <div className="product-detail-grid">
                    <div className="detail-image-box">
                        <img src={product.image} alt={product.name} />
                    </div>
                    
                    <div className="detail-info-box">
                        <span className="detail-category">{product.category}</span>
                        <h1>{product.name}</h1>
                        <p className="detail-price">S/ {product.price.toFixed(2)}</p>
                        
                        <div className="detail-description">
                            <h3>Descripción</h3>
                            <p>{product.description}</p>
                        </div>
                        
                        <div className="detail-actions">
                            <button className="add-to-cart-large" onClick={() => addToCart(product)}>
                                Añadir al Carrito
                            </button>
                        </div>
                        
                        <div className="detail-features">
                            <div className="feature">
                                <i className='bx bx-check-shield'></i>
                                <span>Garantía de artesanía</span>
                            </div>
                            <div className="feature">
                                <i className='bx bx-package'></i>
                                <span>Envío seguro</span>
                            </div>
                            <div className="feature">
                                <i className='bx bx-leaf'></i>
                                <span>Materiales sostenibles</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default ProductDetail;
