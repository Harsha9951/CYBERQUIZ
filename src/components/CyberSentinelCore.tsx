import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Text } from '@react-three/drei';
import * as THREE from 'three';

interface CyberSentinelCoreProps {
  quizState: 'idle' | 'correct' | 'wrong' | 'collab' | 'thinking';
  userLevel: number;
  xp: number;
  streak: number;
  className?: string;
}

const CoreOrb: React.FC<{
  quizState: string;
  userLevel: number;
  xp: number;
  streak: number;
}> = ({ quizState, userLevel, xp, streak }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Color mapping based on quiz state
  const colors = {
    idle: '#00D9FF',      // Cyan
    correct: '#10B981',   // Green
    wrong: '#EF4444',     // Red
    collab: '#8B5CF6',    // Purple
    thinking: '#F59E0B',  // Orange
  };

  // Scale based on user level and XP
  const scale = useMemo(() => {
    const baseScale = 1;
    const levelBonus = userLevel * 0.1;
    const xpBonus = (xp / 1000) * 0.05;
    return Math.min(baseScale + levelBonus + xpBonus, 3);
  }, [userLevel, xp]);

  // Distortion based on streak
  const distort = useMemo(() => {
    return Math.min(0.2 + (streak * 0.05), 1);
  }, [streak]);

  // Animation speed based on quiz state
  const speed = useMemo(() => {
    switch (quizState) {
      case 'correct': return 3;
      case 'wrong': return 0.5;
      case 'thinking': return 2;
      case 'collab': return 1.5;
      default: return 1;
    }
  }, [quizState]);

  // Particle system for energy effects
  const particleCount = 100;
  const particles = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      // Rotation animation
      meshRef.current.rotation.x += 0.01 * speed;
      meshRef.current.rotation.y += 0.02 * speed;
      
      // Pulsing effect
      const pulse = Math.sin(state.clock.elapsedTime * speed) * 0.1 + 1;
      meshRef.current.scale.setScalar(scale * pulse);
    }

    if (particlesRef.current) {
      // Particle rotation
      particlesRef.current.rotation.y += 0.005 * speed;
    }
  });

  return (
    <group>
      {/* Main Core Orb */}
      <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.5}>
        <Sphere ref={meshRef} args={[1, 32, 32]} scale={scale}>
          <MeshDistortMaterial
            color={colors[quizState]}
            emissive={colors[quizState]}
            emissiveIntensity={0.8}
            distort={distort}
            speed={speed}
            roughness={0.1}
            metalness={0.8}
            transparent
            opacity={0.9}
          />
        </Sphere>
      </Float>

      {/* Energy Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={particles}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color={colors[quizState]}
          size={0.05}
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Level Rings */}
      {Array.from({ length: Math.min(userLevel, 5) }).map((_, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <ringGeometry args={[2 + i * 0.5, 2.1 + i * 0.5, 32]} />
          <meshBasicMaterial
            color={colors[quizState]}
            transparent
            opacity={0.3 - i * 0.05}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      {/* Streak Indicators */}
      {streak > 0 && (
        <Text
          position={[0, -2.5, 0]}
          fontSize={0.3}
          color="#F59E0B"
          anchorX="center"
          anchorY="middle"
        >
          🔥 {streak} Day Streak
        </Text>
      )}
    </group>
  );
};

const CyberSentinelCore: React.FC<CyberSentinelCoreProps> = ({
  quizState,
  userLevel,
  xp,
  streak,
  className = '',
}) => {
  return (
    <div className={`relative ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        style={{ background: 'transparent' }}
        gl={{ alpha: true, antialias: true }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00D9FF" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8B5CF6" />
        
        {/* Core Orb */}
        <CoreOrb
          quizState={quizState}
          userLevel={userLevel}
          xp={xp}
          streak={streak}
        />
        
        {/* Controls */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>

      {/* Overlay UI */}
      <div className="absolute top-4 left-4 bg-black/20 backdrop-blur-sm rounded-lg p-3">
        <div className="text-white text-sm space-y-1">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              quizState === 'correct' ? 'bg-green-400' :
              quizState === 'wrong' ? 'bg-red-400' :
              quizState === 'thinking' ? 'bg-orange-400' :
              quizState === 'collab' ? 'bg-purple-400' :
              'bg-cyan-400'
            }`}></div>
            <span className="capitalize">{quizState}</span>
          </div>
          <div>Level {userLevel}</div>
          <div>{xp.toLocaleString()} XP</div>
        </div>
      </div>

      {/* Performance Indicators */}
      <div className="absolute bottom-4 right-4 text-white text-xs bg-black/20 backdrop-blur-sm rounded-lg p-2">
        <div>Core Evolution: {Math.min(Math.floor(xp / 500), 10)}/10</div>
      </div>
    </div>
  );
};

export default CyberSentinelCore;