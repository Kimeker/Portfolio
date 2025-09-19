import { OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { useMediaQuery } from 'react-responsive';
import { useState } from 'react';
import { Room } from './Room';
import HeroLights from './HeroLights';

const HeroExperience = () => {
    const isTablet = useMediaQuery({ query: '(max-width: 1024px)' });
    const isMobile = useMediaQuery({ query: '(max-width: 768px)' });
    const [hovered, setHovered] = useState(false);

    return (
        <Canvas camera={{ position: [0, 0, 3], fov: 45 }}>
            {/* OrbitControls aktiveras endast om det inte är mobil */}
            {!isMobile && (
                <OrbitControls
                    enablePan={false}
                    enableZoom={!isTablet}
                    maxDistance={20}
                    minDistance={3}
                    minPolarAngle={Math.PI / 5}
                    maxPolarAngle={Math.PI / 2}
                    enabled={hovered}
                />
            )}
            <HeroLights />
            <group
                scale={isMobile ? 0.5 : 1}
                rotation={[0, Math.PI / 8, 0]}
                position={[0, isMobile ? -0.3 : 0, 0]}
            >
                <Room
                    onPointerOver={() => setHovered(true)}
                    onPointerOut={() => setHovered(false)}
                />
            </group>
        </Canvas>
    );
};

export default HeroExperience;