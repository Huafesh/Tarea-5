import React from 'react';
import ProductCard from './ProductCard';
import { products } from '../data';
import FadeInScroll from './FadeInScroll';

function ProductList() {
    return (
        <main className="main-content" id="coleccion">
            <FadeInScroll delay={0}>
                <div className="page-title">
                    <h2>Colección Destacada</h2>
                    <span>Descubre piezas únicas</span>
                </div>
            </FadeInScroll>
            
            <div className="products-grid">
                {products.map((product, index) => (
                    <FadeInScroll key={product.id} delay={index * 100}>
                        <ProductCard product={product} />
                    </FadeInScroll>
                ))}
            </div>
        </main>
    );
}

export default ProductList;