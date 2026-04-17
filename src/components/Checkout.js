import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Checkout() {
    const { cartItems, totalPrice, clearCart } = useCart();
    const navigate = useNavigate();
    
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Si entran al checkout sin items y no han comprado, regresarlos.
    if (cartItems.length === 0 && !isSuccess) {
        return (
            <main className="main-content">
                <div className="checkout-empty">
                    <h2>Tu carrito está vacío</h2>
                    <p>Agrega productos antes de finalizar una compra.</p>
                    <Link to="/" className="btn-add-large" style={{width: '250px', display: 'inline-block', textAlign:'center', marginTop: '1rem'}}>
                        Explorar tienda
                    </Link>
                </div>
            </main>
        );
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsProcessing(true);
        
        // Simular un tiempo de procesamiento de pago
        setTimeout(() => {
            setIsProcessing(false);
            setIsSuccess(true);
            clearCart();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 2000);
    };

    if (isSuccess) {
        return (
            <main className="main-content">
                <div className="checkout-success-container">
                    <i className='bx bx-check-circle success-icon'></i>
                    <h2>¡Gracias por tu compra!</h2>
                    <p>Tu orden artesanal de <strong>S/ {totalPrice.toFixed(2)}</strong> se ha procesado con éxito y la estamos preparando para envío.</p>
                    <div className="success-actions">
                        <Link to="/" className="btn-return">Volver al Inicio</Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="main-content">
            <div className="checkout-layout">
                {/* Formulario a la izquierda */}
                <div className="checkout-form-section">
                    <Link to="/" className="back-link">
                        <i className='bx bx-arrow-back'></i> Volver
                    </Link>
                    <h2>Finalizar Compra</h2>
                    
                    <form className="checkout-form" onSubmit={handleSubmit}>
                        <h3>Datos de Envío</h3>
                        <div className="form-group-row">
                            <input type="text" placeholder="Nombre completo" required />
                            <input type="tel" placeholder="Télefono" required />
                        </div>
                        <div className="form-group">
                            <input type="email" placeholder="Correo electrónico" required />
                        </div>
                        <div className="form-group">
                            <input type="text" placeholder="Dirección de envío completa" required />
                        </div>
                        <div className="form-group-row">
                            <input type="text" placeholder="Ciudad" required />
                            <input type="text" placeholder="Código Postal" required />
                        </div>

                        <h3>Pago Seguro (Simulación)</h3>
                        <div className="form-group">
                            <input type="text" placeholder="Número de Tarjeta Ficticio" value="**** **** **** 1234" readOnly />
                        </div>
                        <div className="form-group-row">
                            <input type="text" placeholder="MM/AA" value="12/30" readOnly />
                            <input type="text" placeholder="CVC" value="***" readOnly />
                        </div>

                        <button type="submit" className="checkout-btn submit-btn" disabled={isProcessing}>
                            {isProcessing ? 'Procesando Tarjeta...' : `Pagar S/ ${totalPrice.toFixed(2)}`}
                        </button>
                    </form>
                </div>

                {/* Resumen a la derecha */}
                <div className="checkout-summary">
                    <h3>Resumen de la Orden</h3>
                    <div className="summary-items">
                        {cartItems.map(item => (
                            <div key={item.id} className="summary-item">
                                <span className="sum-qty">{item.quantity}x</span>
                                <span className="sum-name">{item.name}</span>
                                <span className="sum-price">S/ {(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    
                    <div className="summary-totals">
                        <div className="sum-row">
                            <span>Subtotal</span>
                            <span>S/ {totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="sum-row">
                            <span>Envío</span>
                            <span style={{color: 'var(--color-secondary)'}}>Gratis</span>
                        </div>
                        <div className="sum-row total">
                            <span>Total</span>
                            <span>S/ {totalPrice.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default Checkout;
