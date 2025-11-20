import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';

function Model({ url }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={1.5} />;
}

function ARViewer({ modelUrl }) {
  return (
    <div className="w-full h-96 md:h-[500px] bg-gray-100 rounded-xl overflow-hidden shadow-inner">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
        <pointLight position={[-10, -10, -10]} />
        <Model url={modelUrl} />
        <OrbitControls />
      </Canvas>
    </div>
  );
}

export default ARViewer;