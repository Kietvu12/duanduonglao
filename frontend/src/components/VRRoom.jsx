import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment, Html } from "@react-three/drei";
import { Hotspot } from "./Hotspot";
import { useState, useRef, useEffect } from "react";
import * as THREE from "three";

function RoomModel({ modelPath }) {
  const { scene } = useGLTF(modelPath);
  console.log("Loading model:", modelPath);
  return <primitive object={scene} />;
}

// Component để quản lý OrbitControls với target động
function ControlledOrbitControls({ targetPos }) {
  const controlsRef = useRef();
  const targetVectorRef = useRef(new THREE.Vector3());

  useEffect(() => {
    if (targetPos) {
      // Lưu target mới khi targetPos thay đổi
      targetVectorRef.current.set(targetPos[0], targetPos[1], targetPos[2]);
    }
  }, [targetPos]);

  // Smooth transition của target trong useFrame
  useFrame(() => {
    if (controlsRef.current && targetPos) {
      const currentTarget = controlsRef.current.target;
      const targetVec = targetVectorRef.current;
      const distance = currentTarget.distanceTo(targetVec);

      if (distance > 0.01) {
        // Smooth lerp đến target mới
        currentTarget.lerp(targetVec, 0.1);
        controlsRef.current.update();
      } else if (distance > 0.001) {
        // Gần đến đích, copy chính xác
        currentTarget.copy(targetVec);
        controlsRef.current.update();
      }
    }
  });

  return <OrbitControls ref={controlsRef} enableZoom={false} />;
}

// Component bên trong Canvas để dùng useThree
function CameraController({ targetPos }) {
  const { camera } = useThree();
  const prevTargetRef = useRef(null);
  const isAnimatingRef = useRef(false);

  // Animate camera tới targetPos, dừng khi đã đến gần đích
  useFrame(() => {
    if (targetPos) {
      // Kiểm tra xem targetPos có thay đổi không
      const targetChanged =
        !prevTargetRef.current ||
        prevTargetRef.current[0] !== targetPos[0] ||
        prevTargetRef.current[1] !== targetPos[1] ||
        prevTargetRef.current[2] !== targetPos[2];

      if (targetChanged) {
        prevTargetRef.current = [...targetPos];
        isAnimatingRef.current = true;
      }

      if (isAnimatingRef.current) {
        const target = new THREE.Vector3(
          targetPos[0],
          targetPos[1],
          targetPos[2]
        );
        const distance = camera.position.distanceTo(target);

        // Nếu còn xa (> 0.1), tiếp tục lerp
        if (distance > 0.1) {
          camera.position.lerp(target, 0.05);
        } else {
          // Đã đến gần đích, dừng animation để OrbitControls có thể điều khiển tự do
          isAnimatingRef.current = false;
        }
      }
    }
  });

  return null;
}

export default function VRRoom({ modelPath = "/models/room1.glb", onClose }) {
  const hotspots = [
    { position: [1, 0, -1], label: "Sofa" },
    { position: [0, 0, 2], label: "Cửa ra vào" },
    { position: [0, 0, 0], label: "Bàn làm việc" },
  ];

  // Lấy vị trí của hotspot đầu tiên làm điểm khởi đầu
  const initialPosition = hotspots[0].position;
  const [targetPos, setTargetPos] = useState([
    initialPosition[0],
    1,
    initialPosition[2],
  ]);

  const goToNextSpot = (pos) => {
    setTargetPos([pos[0], 1, pos[2]]);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black"
      style={{ width: "100vw", height: "100vh" }}
    >
      <Canvas
        camera={{
          position: [initialPosition[0], 1, initialPosition[2]],
          fov: 50,
        }}
      >
        <ambientLight intensity={1} />
        <Environment preset="apartment" />
        <RoomModel key={modelPath} modelPath={modelPath} />
        <CameraController targetPos={targetPos} />

        {hotspots.map((hs, idx) => (
          <Hotspot
            key={idx}
            position={hs.position}
            label={hs.label}
            onClick={() => goToNextSpot(hs.position)}
          />
        ))}

        <ControlledOrbitControls targetPos={targetPos} />
      </Canvas>

      {/* Close Button */}
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors"
          aria-label="Đóng VR view"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
