import React, { useState, useEffect } from 'react';
import './Cursor.css';

export default function Cursor() {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [isHidden, setIsHidden] = useState(true);

    useEffect(() => {
        const onMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
            if (isHidden) setIsHidden(false);
        };

        const onMouseLeave = () => setIsHidden(true);
        const onMouseEnter = () => setIsHidden(false);

        window.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseleave', onMouseLeave);
        document.addEventListener('mouseenter', onMouseEnter);

        // Check for interactive elements
        const handleMouseOver = (e) => {
            const target = e.target;
            if (target.closest('a') || target.closest('button') || target.closest('.product-card')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseleave', onMouseLeave);
            document.removeEventListener('mouseenter', onMouseEnter);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, [isHidden]);

    if (isHidden) return null;

    return (
        <div 
            className={`custom-cursor ${isHovering ? 'cursor-hover' : ''}`}
            style={{ 
                transform: `translate3d(${position.x}px, ${position.y}px, 0)` 
            }}
        >
            <div className="cursor-dot"></div>
            <div className="cursor-ring"></div>
        </div>
    );
}
