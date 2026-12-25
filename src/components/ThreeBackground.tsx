import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme, type Theme } from '@/hooks/use-theme';

type Look = { color: string; glow: string; opacity: number; wireframe: boolean };

/** Reads the current theme's colours from the CSS variables so the shapes match it. */
const readLook = (theme: Theme): Look => {
  const css = getComputedStyle(document.documentElement);
  const hsl = (name: string) => `hsl(${css.getPropertyValue(name).trim().split(/\s+/).join(', ')})`;
  return {
    color: hsl('--primary'),
    glow: hsl('--accent'),
    opacity: theme === 'daylight' ? 0.22 : theme === 'terminal' ? 0.5 : 0.45,
    wireframe: theme === 'terminal',
  };
};

const FloatingGeometry = ({
  position,
  geometry,
  look,
  animate,
}: {
  position: [number, number, number];
  geometry: 'sphere' | 'box' | 'torus';
  look: Look;
  animate: boolean;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!animate || !meshRef.current) return;
    meshRef.current.rotation.x += 0.006;
    meshRef.current.rotation.y += 0.008;
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + position[0]) * 0.4;
  });

  return (
    <mesh ref={meshRef} position={position}>
      {geometry === 'box' && <boxGeometry args={[0.8, 0.8, 0.8]} />}
      {geometry === 'torus' && <torusGeometry args={[0.6, 0.2, 16, 100]} />}
      {geometry === 'sphere' && <sphereGeometry args={[0.5, 32, 32]} />}
      <meshStandardMaterial
        color={look.color}
        transparent
        opacity={look.opacity}
        roughness={0.15}
        metalness={0.85}
        wireframe={look.wireframe}
      />
    </mesh>
  );
};

const SHAPES: { position: [number, number, number]; geometry: 'sphere' | 'box' | 'torus' }[] = [
  { position: [-4, 2, -5], geometry: 'sphere' },
  { position: [4, -2, -3], geometry: 'box' },
  { position: [0, 3, -7], geometry: 'torus' },
  { position: [-6, -1, -4], geometry: 'sphere' },
  { position: [6, 1, -6], geometry: 'box' },
  { position: [2, -3, -2], geometry: 'torus' },
];

const hasWebGL = () => {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
};

const ThreeBackground = () => {
  const [supported] = useState(hasWebGL);
  const { theme } = useTheme();
  const [look, setLook] = useState<Look>(() => readLook(theme));
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    // wait one frame so the new theme's variables are applied before reading them
    const id = requestAnimationFrame(() => setLook(readLook(theme)));
    return () => cancelAnimationFrame(id);
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setAnimate(!mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (!supported) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }} frameloop={animate ? 'always' : 'demand'}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.6} color={look.glow} />
        {SHAPES.map((s, i) => (
          <FloatingGeometry key={i} position={s.position} geometry={s.geometry} look={look} animate={animate} />
        ))}
      </Canvas>
    </div>
  );
};

export default ThreeBackground;
