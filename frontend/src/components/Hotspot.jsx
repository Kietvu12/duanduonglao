import { Html } from "@react-three/drei";

export function Hotspot({ position = [0, 1, 0], onClick, label = "Go →" }) {
  return (
    <group position={position}>
      {/* Sphere nhỏ để dễ nhìn trong 3D */}
      <mesh>
        <sphereGeometry args={[0.1, 32, 32]} />
        <meshBasicMaterial color="yellow" />
      </mesh>

      {/* Nút HTML với TailwindCSS */}
      <Html center>
        <div
          onClick={onClick}
          className="
            bg-red-600 bg-opacity-80 
            text-white 
            px-3 py-1.5 
            rounded-md 
            font-bold 
            text-center 
            cursor-pointer 
            shadow-lg
            hover:bg-red-700
            transition-colors
          "
        >
          {label}
        </div>
      </Html>
    </group>
  );
}
