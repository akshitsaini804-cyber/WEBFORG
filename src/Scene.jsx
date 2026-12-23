import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Metal पर blue/purple reflections के लिए छोटा environment (कोई image download नहीं)
function Studio() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const room = new THREE.Scene();
    room.background = new THREE.Color("#05071a");
    [["#2f7bff", -5, 2, 2], ["#9b4dff", 5, -1, 1], ["#ffffff", 0, 6, 0], ["#1b2a6b", 0, -5, 3]].forEach(([c, x, y, z]) => {
      const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(4, 4),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(3), side: THREE.DoubleSide })
      );
      panel.position.set(x, y, z);
      panel.lookAt(0, 0, 0);
      room.add(panel);
    });
    const pmrem = new THREE.PMREMGenerator(gl);
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;
    return () => {
      scene.environment = null;
      target.dispose();
      pmrem.dispose();
      room.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
    };
  }, [gl, scene]);
  return null;
}

function Core({ input, scroll, still, low }) {
  const group = useRef(), ringA = useRef(), ringB = useRef();
  const narrow = useThree((s) => s.size.width < 760);
  useFrame((state, delta) => {
    const g = group.current;
    const p = input.current;
    if (!still) {
      g.rotation.y += delta * 0.18;
      ringA.current.rotation.z += delta * 0.25;
      ringB.current.rotation.x += delta * 0.18;
    }
    // drag / mouse से घुमाव
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, p.y * 0.5, 4, delta);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, -p.x * 0.35, 4, delta);
    g.position.x = THREE.MathUtils.damp(g.position.x, (narrow ? 0 : 1.7) + p.x * 0.25, 4, delta);
    g.position.y = narrow ? 0.9 : 0;
    // scroll पर camera पीछे और ऊपर जाता है
    const s = scroll.current;
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, 6 + s * 3, 3, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, -s * 1.5, 3, delta);
  });
  return (
    <group ref={group} scale={narrow ? 0.72 : 1}>
      <mesh>
        <icosahedronGeometry args={[1.35, low ? 6 : 16]} />
        <meshStandardMaterial color="#aab6ff" metalness={1} roughness={0.18} />
      </mesh>
      <mesh scale={1.14}>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshBasicMaterial color="#4f8cff" wireframe transparent opacity={0.22} />
      </mesh>
      <mesh ref={ringA} rotation={[1.25, 0.2, 0]}>
        <torusGeometry args={[2.15, 0.025, 8, low ? 64 : 160]} />
        <meshBasicMaterial color="#9b4dff" />
      </mesh>
      <mesh ref={ringB} rotation={[0.4, 0.9, 0]}>
        <torusGeometry args={[2.5, 0.012, 8, low ? 64 : 160]} />
        <meshBasicMaterial color="#2f7bff" />
      </mesh>
    </group>
  );
}

function Particles({ count, still }) {
  const ref = useRef();
  const positions = useMemo(
    () => Float32Array.from({ length: count * 3 }, () => (Math.random() - 0.5) * 16),
    [count]
  );
  useFrame((_, delta) => { if (!still) ref.current.rotation.y += delta * 0.02; });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#8fb4ff" transparent opacity={0.75} depthWrite={false} />
    </points>
  );
}

export default function Scene({ still }) {
  const box = useRef();
  const input = useRef({ x: 0, y: 0 });
  const scroll = useRef(0);
  const [visible, setVisible] = useState(true);
  const low = useMemo(() => window.innerWidth < 760 || (navigator.hardwareConcurrency || 4) <= 4, []);

  useEffect(() => {
    const move = (e) => {
      input.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      input.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => { scroll.current = Math.min(window.scrollY / window.innerHeight, 1); };
    if (!still) window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    // Hero screen से बाहर हो तो rendering बंद, phone गर्म न हो
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(box.current);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [still]);

  return (
    <div ref={box} className="canvas" aria-hidden="true">
      <Canvas
        dpr={[1, low ? 1.25 : 1.75]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: !low, powerPreference: "low-power", alpha: true }}
        frameloop={!visible ? "never" : still ? "demand" : "always"}
      >
        <Studio />
        <ambientLight intensity={0.3} />
        <pointLight position={[-4, 3, 4]} intensity={40} color="#2f7bff" />
        <pointLight position={[4, -2, 3]} intensity={40} color="#9b4dff" />
        <Core input={input} scroll={scroll} still={still} low={low} />
        <Particles count={low ? 250 : 900} still={still} />
      </Canvas>
    </div>
  );
}
