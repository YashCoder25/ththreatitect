import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';
import useMediaQuery from '../../hooks/useMediaQuery';
import { sampleMask } from '../../data/landMask';
import Button from '../ui/Button';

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

// Global country & regional hubs (India listed FIRST as primary origin)
const COUNTRIES = [
  { code: 'IN', name: 'India', lat: 21.0, lon: 78.9, primary: true },
  { code: 'AE', name: 'UAE', lat: 25.2, lon: 55.3 },
  { code: 'SG', name: 'Singapore', lat: 1.35, lon: 103.8 },
  { code: 'JP', name: 'Japan', lat: 35.7, lon: 139.7 },
  { code: 'AU', name: 'Australia', lat: -33.8, lon: 151.2 },
  { code: 'GB', name: 'United Kingdom', lat: 51.5, lon: -0.1 },
  { code: 'DE', name: 'Germany', lat: 50.1, lon: 8.7 },
  { code: 'FR', name: 'France', lat: 48.8, lon: 2.35 },
  { code: 'US', name: 'United States', lat: 39.8, lon: -98.5 },
  { code: 'CA', name: 'Canada', lat: 45.4, lon: -75.7 },
  { code: 'BR', name: 'Brazil', lat: -23.5, lon: -46.6 },
  { code: 'ZA', name: 'South Africa', lat: -26.2, lon: 28.0 },
];

const DRAG_RAD_PER_PX = 0.0065;

function latLonToVec3(lat, lon, r) {
  const latRad = (lat * Math.PI) / 180;
  const lonRad = (lon * Math.PI) / 180;
  return new THREE.Vector3(
    r * Math.cos(latRad) * Math.sin(lonRad),
    r * Math.sin(latRad),
    r * Math.cos(latRad) * Math.cos(lonRad)
  );
}

/** Samples the Natural Earth land mask on a Fibonacci sphere so dots are evenly spaced. */
function buildWorldPoints(totalSamples, radius) {
  const world = [];
  const india = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < totalSamples; i++) {
    const yNorm = 1 - (i / (totalSamples - 1)) * 2;
    const lat = Math.asin(yNorm) * (180 / Math.PI);
    let lon = (((goldenAngle * i) % (Math.PI * 2)) * 180) / Math.PI;
    if (lon > 180) lon -= 360;

    const cell = sampleMask(lat, lon);
    if (cell === 2) {
      const v = latLonToVec3(lat, lon, radius + 0.025);
      india.push(v.x, v.y, v.z);
    } else if (cell === 1) {
      const v = latLonToVec3(lat, lon, radius);
      world.push(v.x, v.y, v.z);
    }
  }

  return {
    worldPositions: new Float32Array(world),
    indiaPositions: new Float32Array(india),
  };
}

function buildGraticuleGeometry(radius) {
  const pts = [];
  const segs = 64;
  // Latitude circles
  [-60, -30, 0, 30, 60].forEach((lat) => {
    for (let i = 0; i < segs; i++) {
      const lon1 = -180 + (i / segs) * 360;
      const lon2 = -180 + ((i + 1) / segs) * 360;
      const p1 = latLonToVec3(lat, lon1, radius);
      const p2 = latLonToVec3(lat, lon2, radius);
      pts.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
    }
  });
  // Longitude meridians
  for (let lon = -180; lon < 180; lon += 30) {
    for (let i = 0; i < segs; i++) {
      const lat1 = -85 + (i / segs) * 170;
      const lat2 = -85 + ((i + 1) / segs) * 170;
      const p1 = latLonToVec3(lat1, lon, radius);
      const p2 = latLonToVec3(lat2, lon, radius);
      pts.push(p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  return geo;
}

function buildArcCurve(from, to, radius) {
  const start = latLonToVec3(from.lat, from.lon, radius);
  const end = latLonToVec3(to.lat, to.lon, radius);
  const dist = start.distanceTo(end);
  const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(radius + dist * 0.34);
  return new THREE.QuadraticBezierCurve3(start, mid, end);
}

/** Dynamically frames the 3D globe and fog so portrait mobile screens never crop or fog out the sphere. */
function ResponsiveCamera({ fovDeg = 46 }) {
  const { camera, size, scene } = useThree();
  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    const halfFovRad = ((fovDeg / 2) * Math.PI) / 180;
    const desiredWidth = 4.65;
    const zForWidth = desiredWidth / (2 * Math.tan(halfFovRad) * aspect);
    const z = aspect < 1 ? Math.min(Math.max(zForWidth, 6.4), 13.5) : 6.1;

    camera.position.set(0, 0, z);
    camera.updateProjectionMatrix();

    if (scene.fog) {
      scene.fog.near = Math.max(1, z - 0.3);
      scene.fog.far = z + 6.4;
    }
  }, [camera, size.width, size.height, scene, fovDeg]);
  return null;
}

function CyberWorldGlobe({ isMobile, drag, resetSignal }) {
  const root = useRef();
  const indiaBeacon = useRef();
  const ring1 = useRef();
  const ring2 = useRef();
  const packetMesh = useRef();

  const globeRadius = 2.08;
  // Orientation is a quaternion so the globe can be dragged a full 360° on any axis (no gimbal lock / pole stops).
  // Home view: India (lon 78.9°E) faces the camera (+Z), tilted slightly toward the viewer.
  const homeQuat = useMemo(
    () =>
      new THREE.Quaternion()
        .setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.26)
        .multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -(78.9 * Math.PI) / 180)),
    []
  );
  const orientation = useRef(homeQuat.clone());
  const homing = useRef(false);
  const AXIS_Y = useMemo(() => new THREE.Vector3(0, 1, 0), []);
  const dq = useMemo(() => new THREE.Quaternion(), []);
  const dragAxis = useMemo(() => new THREE.Vector3(), []);

  const sampleCount = isMobile ? 6000 : 12000;
  const { worldPositions, indiaPositions } = useMemo(
    () => buildWorldPoints(sampleCount, globeRadius + 0.02),
    [sampleCount]
  );

  const graticuleGeo = useMemo(() => buildGraticuleGeometry(globeRadius), []);

  const indiaHub = COUNTRIES[0];
  const countryNodes = useMemo(
    () =>
      COUNTRIES.map((c) => ({
        ...c,
        pos: latLonToVec3(c.lat, c.lon, globeRadius + 0.045),
      })),
    []
  );

  const arcs = useMemo(() => {
    return COUNTRIES.slice(1).map((target, idx) => {
      const curve = buildArcCurve(indiaHub, target, globeRadius + 0.03);
      const pts = curve.getPoints(36);
      const arr = [];
      for (let i = 0; i < pts.length - 1; i++) {
        arr.push(pts[i].x, pts[i].y, pts[i].z, pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
      return {
        curve,
        geo,
        speed: 0.24 + (idx % 4) * 0.05,
        phase: idx / (COUNTRIES.length - 1),
      };
    });
  }, [indiaHub]);

  const ringGeo1 = useMemo(() => {
    const pts = [];
    const r = 2.72;
    for (let i = 0; i < 96; i++) {
      const a1 = (i / 96) * Math.PI * 2;
      const a2 = ((i + 1) / 96) * Math.PI * 2;
      pts.push(Math.cos(a1) * r, 0, Math.sin(a1) * r, Math.cos(a2) * r, 0, Math.sin(a2) * r);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return geo;
  }, []);

  const ringGeo2 = useMemo(() => {
    const pts = [];
    const r = 3.12;
    for (let i = 0; i < 104; i++) {
      const a1 = (i / 104) * Math.PI * 2;
      const a2 = ((i + 1) / 104) * Math.PI * 2;
      pts.push(Math.cos(a1) * r, 0, Math.sin(a1) * r, Math.cos(a2) * r, 0, Math.sin(a2) * r);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return geo;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const posVec = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    return () => {
      graticuleGeo.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      arcs.forEach((a) => a.geo.dispose());
    };
  }, [graticuleGeo, ringGeo1, ringGeo2, arcs]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const q = orientation.current;
    const d = drag.current;

    if (resetSignal.current !== d.lastReset) {
      d.lastReset = resetSignal.current;
      homing.current = true;
      d.vx = 0;
      d.vy = 0;
    }

    if (d.active) {
      // Rotate about the screen's X/Y axes by the pointer movement since last frame.
      if (d.dx || d.dy) {
        dragAxis.set(d.dy, d.dx, 0);
        const angle = dragAxis.length() * DRAG_RAD_PER_PX;
        dq.setFromAxisAngle(dragAxis.normalize(), angle);
        q.premultiply(dq);
        d.vx = d.dx / Math.max(dt, 1 / 120);
        d.vy = d.dy / Math.max(dt, 1 / 120);
        d.dx = 0;
        d.dy = 0;
        d.lastMove = t;
      }
      homing.current = false;
    } else if (homing.current) {
      q.slerp(homeQuat, 1 - Math.exp(-dt * 4));
      if (q.angleTo(homeQuat) < 0.002) homing.current = false;
    } else if (Math.abs(d.vx) > 0.02 || Math.abs(d.vy) > 0.02) {
      // Inertia after release
      dragAxis.set(d.vy, d.vx, 0);
      const angle = dragAxis.length() * dt * DRAG_RAD_PER_PX;
      dq.setFromAxisAngle(dragAxis.normalize(), angle);
      q.premultiply(dq);
      const damp = Math.exp(-dt * 3.2);
      d.vx *= damp;
      d.vy *= damp;
      d.lastMove = t;
    } else if (t - d.lastMove > 2.5) {
      // Gentle idle spin (screen-vertical axis) once the visitor stops interacting
      dq.setFromAxisAngle(AXIS_Y, dt * 0.075);
      q.premultiply(dq);
    }

    if (root.current) root.current.quaternion.copy(q);

    if (indiaBeacon.current) {
      const s = 1 + Math.sin(t * 3.2) * 0.22;
      indiaBeacon.current.scale.setScalar(s);
    }

    if (ring1.current) ring1.current.rotation.y += dt * 0.2;
    if (ring2.current) ring2.current.rotation.y -= dt * 0.14;

    if (packetMesh.current) {
      for (let i = 0; i < arcs.length; i++) {
        const arc = arcs[i];
        const progress = (t * arc.speed + arc.phase) % 1;
        arc.curve.getPoint(progress, posVec);
        dummy.position.copy(posVec);
        dummy.scale.setScalar(0.045);
        dummy.updateMatrix();
        packetMesh.current.setMatrixAt(i, dummy.matrix);
      }
      packetMesh.current.instanceMatrix.needsUpdate = true;
    }
  });

  const indiaLookAt = useMemo(() => {
    const p = countryNodes[0].pos.clone().multiplyScalar(2);
    return p;
  }, [countryNodes]);

  return (
    <group position={[0, -0.08, 0]}>
    <group ref={root}>
      {/* Depth-only occluder: hides the far side of the globe so rotating it never shows mirrored continents */}
      <mesh renderOrder={-1}>
        <sphereGeometry args={[globeRadius * 0.99, 48, 48]} />
        <meshBasicMaterial colorWrite={false} />
      </mesh>

      {/* Deep Navy ocean core */}
      <mesh>
        <sphereGeometry args={[globeRadius * 0.985, 42, 42]} />
        <meshBasicMaterial color="#051629" transparent opacity={0.9} depthWrite={false} />
      </mesh>

      {/* Latitude / Longitude graticule */}
      <lineSegments geometry={graticuleGeo}>
        <lineBasicMaterial color="#0066FF" transparent opacity={0.14} />
      </lineSegments>

      {/* Global continent landmasses (all countries) */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[worldPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#7FB0FF"
          size={isMobile ? 0.068 : 0.036}
          transparent
          opacity={0.78}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* India primary landmass highlight */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[indiaPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#FFFFFF"
          size={isMobile ? 0.095 : 0.052}
          transparent
          opacity={0.98}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* India primary glowing beacon ring + node */}
      <group
        position={countryNodes[0].pos}
        onUpdate={(self) => self.lookAt(indiaLookAt)}
      >
        <mesh>
          <circleGeometry args={[0.055, 24]} />
          <meshBasicMaterial color="#0066FF" side={THREE.DoubleSide} />
        </mesh>
        <mesh ref={indiaBeacon}>
          <ringGeometry args={[0.085, 0.12, 32]} />
          <meshBasicMaterial color="#7FB0FF" transparent opacity={0.9} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.28, 8]} />
          <meshBasicMaterial color="#0066FF" transparent opacity={0.95} />
        </mesh>
      </group>

      {/* All global country hub nodes */}
      {countryNodes.slice(1).map((c) => (
        <mesh key={c.code} position={c.pos}>
          <sphereGeometry args={[0.032, 10, 10]} />
          <meshBasicMaterial color="#7FB0FF" />
        </mesh>
      ))}

      {/* Great-circle arcs radiating from India to global countries */}
      {arcs.map((a, idx) => (
        <lineSegments key={idx} geometry={a.geo}>
          <lineBasicMaterial color="#0066FF" transparent opacity={0.34} />
        </lineSegments>
      ))}

      {/* Traveling security telemetry pulses along arcs */}
      <instancedMesh ref={packetMesh} args={[null, null, arcs.length]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color="#FFFFFF" toneMapped={false} />
      </instancedMesh>

    </group>

      {/* Outer orbital defense rings (decorative; stay put while the globe is dragged) */}
      <lineSegments ref={ring1} geometry={ringGeo1} rotation={[Math.PI * 0.34, 0.2, 0.28]}>
        <lineBasicMaterial color="#0066FF" transparent opacity={0.36} />
      </lineSegments>
      <lineSegments ref={ring2} geometry={ringGeo2} rotation={[-Math.PI * 0.24, 0.4, -0.3]}>
        <lineBasicMaterial color="#7FB0FF" transparent opacity={0.2} />
      </lineSegments>
    </group>
  );
}

function StaticFallback({ animate }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-navy-950">
      <div className="cyber-grid-dark absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,black,transparent)]" />
      <div
        className={`absolute left-1/2 top-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cobalt/35 sm:h-[34rem] sm:w-[34rem] ${
          animate ? 'animate-pulse' : ''
        }`}
        style={{ background: 'radial-gradient(circle, rgba(0,102,255,0.24) 0%, rgba(10,37,64,0.45) 48%, transparent 72%)' }}
      />
    </div>
  );
}

/** Full-screen 3D World Globe highlighting India first and global country hubs. Drag to rotate 360°. */
export default function HeroScene3D() {
  const reduce = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const [webglOk, setWebglOk] = useState(true);
  const [inView, setInView] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [moved, setMoved] = useState(false); // true once the visitor has turned the globe away from home
  const wrapRef = useRef(null);
  const resetSignal = useRef(0);
  const drag = useRef({ active: false, engaged: false, id: null, startX: 0, startY: 0, x: 0, y: 0, dx: 0, dy: 0, vx: 0, vy: 0, lastMove: -10, lastReset: 0, lastEvent: 0 });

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
  }, [webglOk, reduce]);

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const d = drag.current;
    if (d.active && e.pointerType !== 'mouse') return;
    const isMouse = e.pointerType === 'mouse';
    d.active = isMouse;
    d.engaged = isMouse;
    d.id = e.pointerId;
    d.startX = e.clientX;
    d.startY = e.clientY;
    d.x = e.clientX;
    d.y = e.clientY;
    d.dx = 0;
    d.dy = 0;
    d.vx = 0;
    d.vy = 0;
    d.lastEvent = performance.now();
    if (isMouse) {
      e.currentTarget.setPointerCapture?.(e.pointerId);
      setDragging(true);
    }
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (e.pointerId !== d.id || d.id === null) return;
    if (!d.engaged) {
      const totalDx = e.clientX - d.startX;
      const totalDy = e.clientY - d.startY;
      // On touchscreens, let mostly-vertical swipes scroll the page naturally.
      if (Math.hypot(totalDx, totalDy) < 6) return;
      if (Math.abs(totalDy) > Math.abs(totalDx) * 1.15) {
        d.id = null;
        return;
      }
      d.engaged = true;
      d.active = true;
      d.x = e.clientX;
      d.y = e.clientY;
      setDragging(true);
      setMoved(true);
      return;
    }
    if (!d.active) return;
    const stepX = e.clientX - d.x;
    const stepY = e.clientY - d.y;
    if (e.pointerType === 'mouse' && !moved && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > 6) {
      setMoved(true);
    }
    d.dx += stepX;
    d.dy += stepY;
    d.x = e.clientX;
    d.y = e.clientY;
    d.lastEvent = performance.now();
  };
  const endDrag = (e) => {
    const d = drag.current;
    if (e.pointerId !== d.id) return;
    d.id = null;
    d.engaged = false;
    if (!d.active) return;
    d.active = false;
    // Released after pausing: no fling.
    if (performance.now() - d.lastEvent > 90) {
      d.vx = 0;
      d.vy = 0;
    }
    setDragging(false);
  };
  const resetView = () => {
    resetSignal.current += 1;
    setMoved(false);
  };

  if (reduce || !webglOk) {
    return <StaticFallback animate={!reduce} />;
  }

  return (
    <>
      <div
        ref={wrapRef}
        aria-hidden="true"
        data-cursor="action"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={resetView}
        style={{ touchAction: 'pan-y' }}
        className={`absolute inset-0 select-none bg-navy-950 ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
      >
        <div className="cyber-grid-dark pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_48%,black,transparent)]" />
        <WebGLErrorBoundary fallback={<StaticFallback animate />}>
          <Suspense fallback={<StaticFallback animate />}>
            <Canvas
              frameloop={inView ? 'always' : 'demand'}
              dpr={isMobile ? [1, 1.25] : [1, 1.75]}
              camera={{ position: [0, 0, isMobile ? 7.6 : 6.1], fov: 46 }}
              gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
              onCreated={({ gl }) => {
                gl.setClearColor('#051629', 0);
              }}
            >
              <fog attach="fog" args={['#051629', 5.8, 12.5]} />
              <ResponsiveCamera fovDeg={46} />
              <CyberWorldGlobe isMobile={isMobile} drag={drag} resetSignal={resetSignal} />
            </Canvas>
          </Suspense>
        </WebGLErrorBoundary>
      </div>
      {moved && (
        <Button type="button" variant="chip" size="sm" onClick={resetView} className="absolute right-4 top-[4.85rem] z-10 sm:bottom-[5.25rem] sm:right-8 sm:top-auto">
          Reset globe view
        </Button>
      )}
    </>
  );
}
