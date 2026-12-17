import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';
import useMediaQuery from '../../hooks/useMediaQuery';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function buildSpherePoints(count, radius) {
  const positions = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    positions[i * 3] = Math.cos(theta) * r * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = Math.sin(theta) * r * radius;
  }
  return positions;
}

function buildRingPoints(radius, segments = 128) {
  const pts = [];
  for (let i = 0; i < segments; i++) {
    const a1 = (i / segments) * Math.PI * 2;
    const a2 = ((i + 1) / segments) * Math.PI * 2;
    pts.push(Math.cos(a1) * radius, 0, Math.sin(a1) * radius);
    pts.push(Math.cos(a2) * radius, 0, Math.sin(a2) * radius);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  return geo;
}

function CyberGlobe({ isMobile, pointer }) {
  const root = useRef();
  const outerShield = useRef();
  const innerCore = useRef();
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();
  const packetMesh = useRef();

  const particleCount = isMobile ? 420 : 1100;
  const packetCount = isMobile ? 16 : 36;
  const shieldRadius = 2.05;

  const cloudPositions = useMemo(() => buildSpherePoints(particleCount, 2.18), [particleCount]);
  const ringGeo1 = useMemo(() => buildRingPoints(2.75, 112), []);
  const ringGeo2 = useMemo(() => buildRingPoints(3.2, 128), []);
  const ringGeo3 = useMemo(() => buildRingPoints(3.65, 144), []);

  const packets = useMemo(() => {
    const items = [];
    for (let i = 0; i < packetCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const dir = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta),
        Math.sin(phi) * Math.sin(theta),
        Math.cos(phi)
      );
      items.push({
        dir,
        dist: 2.3 + Math.random() * 2.6,
        speed: 0.75 + Math.random() * 0.85,
        hit: 0,
      });
    }
    return items;
  }, [packetCount]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tempColor = useMemo(() => new THREE.Color(), []);
  const whiteColor = useMemo(() => new THREE.Color('#FFFFFF'), []);
  const cobaltColor = useMemo(() => new THREE.Color('#0066FF'), []);
  const skyColor = useMemo(() => new THREE.Color('#7FB0FF'), []);

  useEffect(() => {
    return () => {
      ringGeo1.dispose();
      ringGeo2.dispose();
      ringGeo3.dispose();
    };
  }, [ringGeo1, ringGeo2, ringGeo3]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (root.current) {
      const targetX = isMobile ? 0 : pointer.current.y * 0.22;
      const targetY = isMobile ? 0 : pointer.current.x * 0.3;
      root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, targetX, dt * 3);
      root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, targetY + t * 0.06, dt * 3);
    }

    if (outerShield.current) {
      outerShield.current.rotation.y += dt * 0.08;
      outerShield.current.rotation.z = Math.sin(t * 0.25) * 0.08;
    }
    if (innerCore.current) {
      innerCore.current.rotation.y -= dt * 0.18;
      innerCore.current.rotation.x += dt * 0.09;
      const pulse = 1 + Math.sin(t * 1.8) * 0.03;
      innerCore.current.scale.setScalar(pulse);
    }
    if (ring1.current) ring1.current.rotation.y += dt * 0.24;
    if (ring2.current) ring2.current.rotation.y -= dt * 0.16;
    if (ring3.current) ring3.current.rotation.z += dt * 0.12;

    if (packetMesh.current) {
      for (let i = 0; i < packets.length; i++) {
        const p = packets[i];
        if (p.hit > 0) {
          p.hit -= dt * 2.4;
          if (p.hit <= 0) {
            p.dist = 4.4 + Math.random() * 1.2;
            p.hit = 0;
          }
          const s = 0.05 + (1 - Math.max(0, p.hit)) * 0.14;
          dummy.position.copy(p.dir).multiplyScalar(shieldRadius + 0.08);
          dummy.scale.setScalar(s);
          dummy.lookAt(0, 0, 0);
          dummy.updateMatrix();
          packetMesh.current.setMatrixAt(i, dummy.matrix);
          tempColor.copy(cobaltColor).lerp(whiteColor, Math.max(0, p.hit));
          packetMesh.current.setColorAt(i, tempColor);
        } else {
          p.dist -= p.speed * dt;
          if (p.dist <= shieldRadius + 0.08) {
            p.hit = 1;
          }
          dummy.position.copy(p.dir).multiplyScalar(p.dist);
          dummy.lookAt(0, 0, 0);
          dummy.scale.set(0.03, 0.03, 0.22);
          dummy.updateMatrix();
          packetMesh.current.setMatrixAt(i, dummy.matrix);
          packetMesh.current.setColorAt(i, skyColor);
        }
      }
      packetMesh.current.instanceMatrix.needsUpdate = true;
      if (packetMesh.current.instanceColor) packetMesh.current.instanceColor.needsUpdate = true;
    }
  });

  return (
    <group ref={root} position={[0, -0.1, 0]}>
      {/* Outer geodesic shield */}
      <mesh ref={outerShield}>
        <icosahedronGeometry args={[shieldRadius, 2]} />
        <meshBasicMaterial color="#0066FF" wireframe transparent opacity={0.22} />
      </mesh>

      {/* Subtle volumetric navy core */}
      <mesh>
        <sphereGeometry args={[shieldRadius * 0.96, 32, 32]} />
        <meshBasicMaterial color="#051629" transparent opacity={0.78} />
      </mesh>

      {/* Counter-rotating inner tactical core */}
      <mesh ref={innerCore}>
        <icosahedronGeometry args={[1.08, 1]} />
        <meshBasicMaterial color="#7FB0FF" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Fibonacci point cloud perimeter */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[cloudPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#7FB0FF"
          size={isMobile ? 0.032 : 0.026}
          transparent
          opacity={0.75}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Tilted orbital defense rings */}
      <lineSegments ref={ring1} geometry={ringGeo1} rotation={[Math.PI * 0.34, 0.2, 0.3]}>
        <lineBasicMaterial color="#0066FF" transparent opacity={0.45} />
      </lineSegments>
      <lineSegments ref={ring2} geometry={ringGeo2} rotation={[-Math.PI * 0.28, 0.5, -0.35]}>
        <lineBasicMaterial color="#7FB0FF" transparent opacity={0.25} />
      </lineSegments>
      <lineSegments ref={ring3} geometry={ringGeo3} rotation={[Math.PI * 0.14, -0.4, 0.5]}>
        <lineBasicMaterial color="#0066FF" transparent opacity={0.18} />
      </lineSegments>

      {/* Incoming threat packets intercepted at shield perimeter */}
      <instancedMesh ref={packetMesh} args={[null, null, packetCount]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial toneMapped={false} transparent opacity={0.92} />
      </instancedMesh>
    </group>
  );
}

function StaticFallback({ animate }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-navy-950">
      <div className="cyber-grid-dark absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,black,transparent)]" />
      <div
        className={`absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cobalt/30 ${
          animate ? 'animate-pulse' : ''
        }`}
        style={{ background: 'radial-gradient(circle, rgba(0,102,255,0.22) 0%, rgba(10,37,64,0.4) 45%, transparent 72%)' }}
      />
      <div className="absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky/20" />
    </div>
  );
}

/** Full-screen 3D Three.js / R3F cybersecurity perimeter scene with lightweight mobile & reduced-motion handling. */
export default function HeroScene3D() {
  const reduce = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const [webglOk, setWebglOk] = useState(true);
  const [inView, setInView] = useState(true);
  const wrapRef = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglOk(false);
    } catch {
      setWebglOk(false);
    }
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.02 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (isMobile || reduce || !inView) return;
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [isMobile, reduce, inView]);

  if (reduce || !webglOk) {
    return <StaticFallback animate={!reduce} />;
  }

  return (
    <div ref={wrapRef} aria-hidden="true" className="absolute inset-0 bg-navy-950">
      <div className="cyber-grid-dark pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_48%,black,transparent)]" />
      <WebGLErrorBoundary fallback={<StaticFallback animate />}>
        <Suspense fallback={<StaticFallback animate />}>
          <Canvas
            frameloop={inView ? 'always' : 'demand'}
            dpr={isMobile ? [1, 1.25] : [1, 1.75]}
            camera={{ position: [0, 0, isMobile ? 7.4 : 6.2], fov: 46 }}
            gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => {
              gl.setClearColor('#051629', 0);
            }}
          >
            <fog attach="fog" args={['#051629', 5.5, 12]} />
            <CyberGlobe isMobile={isMobile} pointer={pointer} />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
