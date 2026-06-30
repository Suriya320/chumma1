import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Torus } from '@react-three/drei';
import { scrollState } from '@/lib/scrollStore';
import { PHONE_COMPONENTS, getPhoneColor } from '@/lib/phoneConfig';
import { lerp } from '@/lib/utils';
import { mouseParallax } from '@/hooks/useMouseParallax';
import * as THREE from 'three';

const PHONE_WIDTH = 1.8;
const PHONE_HEIGHT = 3.6;
const PHONE_DEPTH = 0.25;

const BASE_POSITIONS: Record<string, [number, number, number]> = {
  frame: [0, 0, 0],
  backGlass: [0, 0, -0.13],
  display: [0, 0, 0.13],
  battery: [0, 0, -0.05],
  camera: [-0.55, 1.45, -0.16],
  logicBoard: [0.2, 0.1, -0.06],
  speakers: [0, -1.6, 0.05],
  chargingCoil: [0, -1.4, -0.05],
};

function createScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const gradient = ctx.createLinearGradient(0, 0, 512, 1024);
  gradient.addColorStop(0, '#050510');
  gradient.addColorStop(0.5, '#0a0a24');
  gradient.addColorStop(1, '#050510');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 512, 1024);

  // Dynamic Island
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  ctx.roundRect(186, 48, 140, 34, 17);
  ctx.fill();

  // App grid dots
  ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 4; col++) {
      const x = 60 + col * 110;
      const y = 220 + row * 110;
      ctx.beginPath();
      ctx.arc(x, y, 28, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Widget gradient
  const widgetGradient = ctx.createLinearGradient(0, 880, 512, 1024);
  widgetGradient.addColorStop(0, 'rgba(41, 151, 255, 0.3)');
  widgetGradient.addColorStop(1, 'rgba(175, 82, 222, 0.2)');
  ctx.fillStyle = widgetGradient;
  ctx.beginPath();
  ctx.roundRect(40, 860, 432, 120, 24);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  return texture;
}

export function ProceduralPhone() {
  const groupRef = useRef<THREE.Group>(null);
  const frameRef = useRef<THREE.Group>(null);
  const backGlassRef = useRef<THREE.Group>(null);
  const displayRef = useRef<THREE.Group>(null);
  const batteryRef = useRef<THREE.Group>(null);
  const cameraRef = useRef<THREE.Group>(null);
  const boardRef = useRef<THREE.Group>(null);
  const speakersRef = useRef<THREE.Group>(null);
  const coilRef = useRef<THREE.Group>(null);

  const prevExplodedRef = useRef(0);
  const prevRotationRef = useRef(0);
  const prevDisplayOnRef = useRef(0);
  const frameColorRef = useRef(new THREE.Color());
  const glassColorRef = useRef(new THREE.Color());
  const screenTexture = useMemo(() => createScreenTexture(), []);

  const frameMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1a1a1a',
        metalness: 0.9,
        roughness: 0.2,
      }),
    []
  );
  const backGlassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#050505',
        metalness: 0.1,
        roughness: 0.05,
        transmission: 0.2,
        thickness: 0.1,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
      }),
    []
  );
  const frontGlassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#000000',
        metalness: 0.05,
        roughness: 0.02,
        transmission: 0.1,
        thickness: 0.05,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
      }),
    []
  );
  const screenMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: screenTexture,
        color: '#000000',
        emissive: '#000000',
        emissiveIntensity: 0,
        roughness: 0.2,
        metalness: 0.1,
      }),
    [screenTexture]
  );
  const batteryMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1a1a1a',
        metalness: 0.3,
        roughness: 0.4,
        emissive: '#000000',
      }),
    []
  );
  const boardMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#1a2a1a',
        metalness: 0.4,
        roughness: 0.6,
      }),
    []
  );
  const boardTraceMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#d4af37',
        metalness: 0.9,
        roughness: 0.3,
        emissive: '#d4af37',
        emissiveIntensity: 0.2,
      }),
    []
  );
  const cameraBodyMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#050505',
        metalness: 0.7,
        roughness: 0.15,
      }),
    []
  );
  const lensGlassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#0a1a3a',
        metalness: 0.2,
        roughness: 0.02,
        transmission: 0.6,
        thickness: 0.05,
        clearcoat: 1,
      }),
    []
  );
  const speakerMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#111111',
        metalness: 0.2,
        roughness: 0.8,
      }),
    []
  );
  const coilMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#b87333',
        metalness: 1.0,
        roughness: 0.25,
        emissive: '#b87333',
        emissiveIntensity: 0.1,
      }),
    []
  );
  const blackMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#000000',
        metalness: 0.5,
        roughness: 0.4,
      }),
    []
  );
  const chipMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#222222',
        metalness: 0.7,
        roughness: 0.3,
      }),
    []
  );
  const connectorMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#4a4a4a',
        metalness: 0.5,
        roughness: 0.4,
      }),
    []
  );

  const componentRefs = useMemo(
    () => ({
      display: displayRef,
      battery: batteryRef,
      frame: frameRef,
      camera: cameraRef,
      logicBoard: boardRef,
      speakers: speakersRef,
      chargingCoil: coilRef,
    }),
    []
  );

  useFrame((state) => {
    if (!groupRef.current) return;

    const time = state.clock.elapsedTime;
    const targetExploded = scrollState.exploded;
    const targetRotation = scrollState.rotation;
    const targetDisplayOn = scrollState.displayOn;
    const color = getPhoneColor(scrollState.colorIndex);
    const componentIndex = scrollState.componentIndex;

    const currentExploded = lerp(prevExplodedRef.current, targetExploded, 0.08);
    prevExplodedRef.current = currentExploded;

    const currentRotation = lerp(prevRotationRef.current, targetRotation, 0.06);
    prevRotationRef.current = currentRotation;

    const currentDisplayOn = lerp(prevDisplayOnRef.current, targetDisplayOn, 0.05);
    prevDisplayOnRef.current = currentDisplayOn;

    // Floating animation + mouse parallax
    const floatY = Math.sin(time * 0.8) * 0.08;
    const floatRotX = Math.sin(time * 0.6) * 0.02;
    const floatRotZ = Math.cos(time * 0.5) * 0.02;

    groupRef.current.position.y = lerp(groupRef.current.position.y, floatY, 0.1);
    groupRef.current.rotation.x = floatRotX + mouseParallax.y * 0.03;
    groupRef.current.rotation.y = currentRotation + mouseParallax.x * 0.03;
    groupRef.current.rotation.z = floatRotZ;

    // Update frame color
    frameColorRef.current.set(color.frame);
    frameMat.color.lerp(frameColorRef.current, 0.05);
    frameMat.metalness = lerp(frameMat.metalness, color.metalness, 0.05);
    frameMat.roughness = lerp(frameMat.roughness, color.roughness, 0.05);

    // Update glass color
    glassColorRef.current.set(color.glass);
    backGlassMat.color.lerp(glassColorRef.current, 0.05);

    // Display screen glow
    screenMat.emissive.set('#2997ff');
    screenMat.emissiveIntensity = lerp(screenMat.emissiveIntensity, currentDisplayOn * 1.5, 0.05);

    // Component animations
    const componentEntries = [
      ['display', BASE_POSITIONS.display, PHONE_COMPONENTS[0].direction],
      ['battery', BASE_POSITIONS.battery, PHONE_COMPONENTS[1].direction],
      ['frame', BASE_POSITIONS.frame, PHONE_COMPONENTS[2].direction],
      ['camera', BASE_POSITIONS.camera, PHONE_COMPONENTS[3].direction],
      ['logicBoard', BASE_POSITIONS.logicBoard, PHONE_COMPONENTS[4].direction],
      ['speakers', BASE_POSITIONS.speakers, PHONE_COMPONENTS[5].direction],
      ['chargingCoil', BASE_POSITIONS.chargingCoil, PHONE_COMPONENTS[6].direction],
    ] as const;

    componentEntries.forEach(([id, base, dir], index) => {
      const ref = componentRefs[id as keyof typeof componentRefs].current;
      if (!ref) return;

      const isHighlighted = componentIndex === index;
      const glowTarget = isHighlighted ? 1 : 0;
      const glow = lerp((ref.userData.glow as number) ?? 0, glowTarget, 0.08);
      ref.userData.glow = glow;

      const explosionFactor = id === 'frame' ? 0 : currentExploded;
      const targetX = base[0] + dir[0] * explosionFactor;
      const targetY = base[1] + dir[1] * explosionFactor;
      const targetZ = base[2] + dir[2] * explosionFactor;

      ref.position.x = lerp(ref.position.x, targetX, 0.1);
      ref.position.y = lerp(ref.position.y, targetY, 0.1);
      ref.position.z = lerp(ref.position.z, targetZ, 0.1);

      const scale = 1 + glow * 0.03;
      ref.scale.setScalar(lerp(ref.scale.x, scale, 0.1));
    });

    // Highlight emissive updates
    batteryMat.emissive.set(PHONE_COMPONENTS[1].glowColor);
    batteryMat.emissiveIntensity = lerp(
      batteryMat.emissiveIntensity,
      ((componentRefs.battery.current?.userData.glow as number) ?? 0) * 0.8,
      0.1
    );

    lensGlassMat.emissive.set(PHONE_COMPONENTS[3].glowColor);
    lensGlassMat.emissiveIntensity = lerp(
      lensGlassMat.emissiveIntensity,
      ((componentRefs.camera.current?.userData.glow as number) ?? 0) * 0.6,
      0.1
    );

    boardTraceMat.emissiveIntensity = lerp(
      boardTraceMat.emissiveIntensity,
      0.2 + ((componentRefs.logicBoard.current?.userData.glow as number) ?? 0) * 1.0,
      0.1
    );

    coilMat.emissiveIntensity = lerp(
      coilMat.emissiveIntensity,
      0.1 + ((componentRefs.chargingCoil.current?.userData.glow as number) ?? 0) * 0.8,
      0.1
    );

    speakerMat.emissive.set(PHONE_COMPONENTS[5].glowColor);
    speakerMat.emissiveIntensity = lerp(
      speakerMat.emissiveIntensity,
      ((componentRefs.speakers.current?.userData.glow as number) ?? 0) * 0.4,
      0.1
    );
  });

  return (
    <group ref={groupRef} scale={1.2}>
      {/* Frame */}
      <group ref={frameRef}>
        <RoundedBox args={[PHONE_WIDTH, PHONE_HEIGHT, PHONE_DEPTH]} radius={0.15} smoothness={8} castShadow receiveShadow>
          <primitive object={frameMat} attach="material" />
        </RoundedBox>
      </group>

      {/* Back Glass */}
      <group ref={backGlassRef}>
        <RoundedBox args={[PHONE_WIDTH - 0.02, PHONE_HEIGHT - 0.02, 0.02]} radius={0.14} smoothness={8}>
          <primitive object={backGlassMat} attach="material" />
        </RoundedBox>
      </group>

      {/* Display Group */}
      <group ref={displayRef}>
        <RoundedBox args={[PHONE_WIDTH - 0.02, PHONE_HEIGHT - 0.02, 0.02]} radius={0.14} smoothness={8}>
          <primitive object={frontGlassMat} attach="material" />
        </RoundedBox>
        <mesh position={[0, 0, 0.011]} castShadow receiveShadow>
          <planeGeometry args={[PHONE_WIDTH - 0.16, PHONE_HEIGHT - 0.16]} />
          <primitive object={screenMat} attach="material" />
        </mesh>
        <mesh position={[0, 1.55, 0.012]}>
          <capsuleGeometry args={[0.06, 0.22, 4, 8]} />
          <primitive object={blackMat} attach="material" />
        </mesh>
      </group>

      {/* Battery */}
      <group ref={batteryRef}>
        <RoundedBox args={[1.2, 2.2, 0.06]} radius={0.04} smoothness={4}>
          <primitive object={batteryMat} attach="material" />
        </RoundedBox>
        <mesh position={[0, 0.8, 0.031]}>
          <planeGeometry args={[0.3, 0.12]} />
          <primitive object={connectorMat} attach="material" />
        </mesh>
      </group>

      {/* Camera Module */}
      <group ref={cameraRef}>
        <RoundedBox args={[0.7, 0.9, 0.08]} radius={0.12} smoothness={6}>
          <primitive object={cameraBodyMat} attach="material" />
        </RoundedBox>
        {[
          [-0.16, 0.2, 0.05],
          [-0.16, -0.15, 0.05],
          [0.16, 0.0, 0.05],
        ].map((pos, i) => (
          <group key={i} position={pos as [number, number, number]}>
            <mesh>
              <cylinderGeometry args={[0.1, 0.1, 0.06, 32]} />
              <primitive object={blackMat} attach="material" />
            </mesh>
            <mesh position={[0, 0, 0.031]}>
              <circleGeometry args={[0.08, 32]} />
              <primitive object={lensGlassMat} attach="material" />
            </mesh>
          </group>
        ))}
        <mesh position={[0.16, -0.35, 0.04]}>
          <circleGeometry args={[0.04, 32]} />
          <meshBasicMaterial attach="material" color="#ffffff" />
        </mesh>
      </group>

      {/* Logic Board */}
      <group ref={boardRef}>
        <RoundedBox args={[0.8, 1.2, 0.025]} radius={0.02} smoothness={4}>
          <primitive object={boardMat} attach="material" />
        </RoundedBox>
        {[
          [0, 0.3, 0.013, 0.6],
          [0, 0.1, 0.013, 0.5],
          [0, -0.1, 0.013, 0.55],
          [0, -0.3, 0.013, 0.4],
        ].map(([y, z, height, width], i) => (
          <mesh key={i} position={[0, y as number, z as number]}>
            <planeGeometry args={[width as number, height as number]} />
            <primitive object={boardTraceMat} attach="material" />
          </mesh>
        ))}
        <mesh position={[0.15, -0.15, 0.02]}>
          <boxGeometry args={[0.2, 0.2, 0.02]} />
          <primitive object={chipMat} attach="material" />
        </mesh>
      </group>

      {/* Speakers */}
      <group ref={speakersRef}>
        {[
          [-0.5, 0, 0],
          [0.5, 0, 0],
        ].map((pos, i) => (
          <group key={i} position={pos as [number, number, number]}>
            {[...Array(6)].map((_, j) => (
              <mesh key={j} position={[0, j * 0.06 - 0.15, 0]}>
                <cylinderGeometry args={[0.018, 0.018, 0.02, 16]} />
                <primitive object={speakerMat} attach="material" />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* Charging Coil */}
      <group ref={coilRef}>
        <Torus args={[0.22, 0.015, 16, 48]} rotation={[Math.PI / 2, 0, 0]}>
          <primitive object={coilMat} attach="material" />
        </Torus>
        <Torus args={[0.16, 0.012, 16, 48]} rotation={[Math.PI / 2, 0, 0]}>
          <primitive object={coilMat} attach="material" />
        </Torus>
        <mesh position={[0, 0, 0.01]}>
          <cylinderGeometry args={[0.06, 0.06, 0.01, 32]} />
          <primitive object={connectorMat} attach="material" />
        </mesh>
      </group>
    </group>
  );
}
