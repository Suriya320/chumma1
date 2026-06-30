import { Environment as DreiEnvironment } from '@react-three/drei';

export function Environment() {
  return (
    <DreiEnvironment
      preset="city"
      background={false}
      blur={0.7}
    />
  );
}