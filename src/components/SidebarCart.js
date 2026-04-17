import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function SidebarCart() {
    const { isCartOpen, toggleCart, cartItems, removeFromCart, updateQuantity, totalPrice } = useCart();
    const navigate = useNavigate();

    if (!isCartOpen) return null;

    const handleCheckoutClick = () => {
        toggleCart(); // Cierra el carrito
        navigate('/checkout'); // Va a la vista de pago
    };

    return (
        <div className="cart-overlay" onClick={toggleCart}>
            <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
                <div className="cart-header">
                    <h2>Tu Carrito</h2>
                    <button className="close-btn" onClick={toggleCart}>
                        <i className='bx bx-x'></i>
                    </button>
                </div>
                
                <div className="cart-content">
                    {cartItems.length === 0 ? (
                        <div className="empty-cart">
                            <i className='bx bx-shopping-bag'></i>
                            <p>Tu carrito está vacío</p>
                        </div>
                    ) : (
                        <div className="cart-items-list">
                            {cartItems.map((item) => (
                                <div key={item.id} className="cart-item">
                                    <img src={item.image} alt={item.name} className="cart-item-img" />
                                    <div className="cart-item-details">
                                        <h4>{item.name}</h4>
                                        <div className="cart-item-actions">
                                            <div className="quantity-controls">
                                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                                <span>{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                            </div>
                                            <span className="item-price">S/ {(item.price * item.quantity).toFixed(2)}</span>
                                        </div>
                                    </div>
                                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                                        <i className='bx bx-trash'></i>
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {cartItems.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <span>Total</span>
                            <span>S/ {totalPrice.toFixed(2)}</span>
                        </div>
                        <button className="checkout-btn" onClick={handleCheckoutClick}>Finalizar Compra</button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default SidebarCart;
