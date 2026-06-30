import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { scrollState } from '@/lib/scrollStore';
import { lerp } from '@/lib/utils';
import * as THREE from 'three';

export function Lights() {
  const keyLightRef = useRef<THREE.SpotLight>(null);
  const fillLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);

  useFrame(() => {
    const zoom = scrollState.zoom;
    const exploded = scrollState.exploded;
    const componentIndex = scrollState.componentIndex;
    const isHighlight = componentIndex >= 0;

    const keyIntensity = lerp(2, isHighlight ? 3.5 : 2.5, exploded);
    const fillIntensity = lerp(0.8, isHighlight ? 1.2 : 1.0, exploded);
    const rimIntensity = lerp(1.2, 2.0, exploded);

    if (keyLightRef.current) {
      keyLightRef.current.intensity = lerp(keyLightRef.current.intensity, keyIntensity, 0.05);
      keyLightRef.current.position.x = lerp(keyLightRef.current.position.x, 4 * zoom, 0.03);
      keyLightRef.current.position.z = lerp(keyLightRef.current.position.z, 6 * zoom, 0.03);
    }
    if (fillLightRef.current) {
      fillLightRef.current.intensity = lerp(fillLightRef.current.intensity, fillIntensity, 0.05);
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = lerp(rimLightRef.current.intensity, rimIntensity, 0.05);
    }
    if (ambientRef.current) {
      ambientRef.current.intensity = lerp(ambientRef.current.intensity, 0.4, 0.05);
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.4} color="#ffffff" />
      <spotLight
        ref={keyLightRef}
        position={[4, 6, 8]}
        angle={0.4}
        penumbra={0.6}
        intensity={2.5}
        color="#ffffff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0001}
      />
      <pointLight
        ref={fillLightRef}
        position={[-4, 2, 4]}
        intensity={0.8}
        color="#d0e8ff"
        distance={20}
      />
      <directionalLight
        ref={rimLightRef}
        position={[-3, 4, -5]}
        intensity={1.2}
        color="#aaccff"
      />
    </>
  );
}