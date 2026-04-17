import React from 'react';
import './Preloader.css';

export default function Preloader({ isExiting }) {
    return (
        <div className={`preloader-container ${isExiting ? 'preloader-exit' : ''}`}>
            <div className="loader-element">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="spinning-leaf">
                    <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20Z" fill="currentColor" opacity="0.2"/>
                    <path d="M12 2C6.47715 2 2 6.47715 2 12C2 13.916 2.54013 15.7061 3.46824 17.2023C4.16788 15.6558 5.6798 14.5 7.5 14.5C9.98528 14.5 12 16.5147 12 19V22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2Z" fill="currentColor"/>
                </svg>
            </div>
            <h3 className="preloader-title">Tienda de Artesanías</h3>
        </div>
    );
}
