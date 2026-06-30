import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Phone } from './Phone';
import { Lights } from './Lights';
import { Environment } from './Environment';
import { Particles } from './Particles';
import { scrollState } from '@/lib/scrollStore';
import { getPhoneComponent } from '@/lib/phoneConfig';

import * as THREE from 'three';

const DEFAULT_CAMERA_POSITION = new THREE.Vector3(0, 0, 7.5);
const DEFAULT_LOOK_AT = new THREE.Vector3(0, 0, 0);

export function Scene() {
  const camera = useThree((state) => state.camera);
  const targetPositionRef = useRef(new THREE.Vector3().copy(DEFAULT_CAMERA_POSITION));
  const targetLookAtRef = useRef(new THREE.Vector3().copy(DEFAULT_LOOK_AT));
  const currentLookAtRef = useRef(new THREE.Vector3().copy(DEFAULT_LOOK_AT));

  useFrame(() => {
    const component = getPhoneComponent(scrollState.componentIndex);

    if (component) {
      targetPositionRef.current.set(...component.cameraPosition);
      targetLookAtRef.current.set(...component.focus);
    } else if (scrollState.displayOn > 0.3) {
      targetPositionRef.current.set(0, 0, 4.2);
      targetLookAtRef.current.set(0, 0, 0.5);
    } else if (scrollState.zoom > 1.2) {
      targetPositionRef.current.set(0, 0, 7.5 / scrollState.zoom);
      targetLookAtRef.current.set(0, 0, 0);
    } else if (scrollState.exploded > 0.1) {
      targetPositionRef.current.set(0, 0, 5.5);
      targetLookAtRef.current.set(0, 0, 0);
    } else {
      targetPositionRef.current.copy(DEFAULT_CAMERA_POSITION);
      targetLookAtRef.current.copy(DEFAULT_LOOK_AT);
    }

    camera.position.lerp(targetPositionRef.current, 0.04);
    currentLookAtRef.current.lerp(targetLookAtRef.current, 0.04);
    camera.lookAt(currentLookAtRef.current);

    // Subtle camera breathing
    camera.position.y += Math.sin(performance.now() * 0.0005) * 0.002;
  });

  return (
    <>
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 12, 25]} />

      <Lights />
      <Environment />
      <Particles />

      <group position={[0, 0, 0]}>
        <Phone />
      </group>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <shadowMaterial transparent opacity={0.15} />
      </mesh>

      <EffectComposer multisampling={4}>
        <Bloom
          intensity={0.6}
          luminanceThreshold={0.7}
          luminanceSmoothing={0.4}
          mipmapBlur
        />
      </EffectComposer>
    </>
  );
}
