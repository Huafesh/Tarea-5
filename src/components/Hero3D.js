import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float } from '@react-three/drei';
import FadeInScroll from './FadeInScroll';

function PotteryGroup({ scrollY }) {
  const group = useRef();

  useFrame(() => {
    // Rotar gradualmente según el scroll real de la ventana
    // Eliminamos la traslación en Y para que no se hunda debajo del nuevo banner
    const rotationAmount = scrollY * 0.002;
    group.current.rotation.y = rotationAmount;
  });

  return (
    <group ref={group}>
      {/* Jarrón central */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[0.5, -1, 0]} castShadow receiveShadow>
          <torusKnotGeometry args={[1.2, 0.4, 100, 16]} />
          <meshStandardMaterial 
            color="#c25e3f" 
            roughness={0.7} 
            metalness={0.1}
          />
        </mesh>
      </Float>

      {/* Cuenco secundario */}
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[2.5, 1.8, -2]} rotation={[Math.PI/4, 0, 0]} castShadow>
          <sphereGeometry args={[0.7, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial 
            color="#4b6653" 
            roughness={0.8}
            side={2} // THREE.DoubleSide
          />
        </mesh>
      </Float>
      
      {/* Plato decorativo */}
      <Float speed={1} rotationIntensity={0.2} floatIntensity={1.5}>
        <mesh position={[-1.6, 1.5, 1.8]} rotation={[Math.PI/2.5, 0, 0]}>
          <cylinderGeometry args={[0.9, 0.8, 0.1, 32]} />
          <meshStandardMaterial color="#d4c3b3" roughness={0.9} />
        </mesh>
      </Float>
    </group>
  );
}

export default function Hero3D() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="hero-3d-container">
      <FadeInScroll delay={100} className="hero-content">
        <h2 className="hero-title">Arte que respira</h2>
        <p className="hero-subtitle">Descubre el diseño en arcilla, madera y fibras que se adapta a ti mientras exploras.</p>
      </FadeInScroll>
      <FadeInScroll delay={300} className="canvas-wrapper" direction="right">
        <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 8], fov: 45 }}>
          <Environment preset="city" />
          <ambientLight intensity={0.4} />
          <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
          <PotteryGroup scrollY={scrollY} />
        </Canvas>
      </FadeInScroll>
    </div>
  );
}
