import { Suspense, useEffect, useState } from 'react';
import { useGLTF } from '@react-three/drei';
import { ProceduralPhone } from './ProceduralPhone';

function GLBPhone() {
  const { scene } = useGLTF('/models/phone.glb');
  return <primitive object={scene} scale={1.5} position={[0, 0, 0]} rotation={[0, 0, 0]} />;
}

function PhoneContent() {
  const [modelAvailable, setModelAvailable] = useState(false);

  useEffect(() => {
    fetch('/models/phone.glb')
      .then((res) => setModelAvailable(res.ok))
      .catch(() => setModelAvailable(false));
  }, []);

  if (!modelAvailable) {
    return <ProceduralPhone />;
  }

  return (
    <Suspense fallback={<ProceduralPhone />}>
      <GLBPhone />
    </Suspense>
  );
}

export function Phone() {
  return <PhoneContent />;
}