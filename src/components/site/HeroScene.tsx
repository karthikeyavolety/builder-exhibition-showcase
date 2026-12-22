import { Environment, Lightformer, Sparkles, useTexture } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, Suspense, useEffect, useMemo, useRef, type ReactNode, type RefObject } from "react";
import * as THREE from "three";

/** Shared between the page and the scene; written by pointer handlers, read every frame. */
export type SceneInput = {
  /** Pointer position across the window, each axis -1..1. */
  pointerX: number;
  pointerY: number;
  /** Extra turn from dragging, in radians, consumed by the scene. */
  dragDelta: number;
  /** Turn speed left over after a drag, radians per second. */
  dragVelocity: number;
};

type Props = {
  slides: string[];
  input: RefObject<SceneInput>;
  /** False stops the slow automatic turn; dragging still works. */
  autoTurn: boolean;
  /** False stops rendering, for when the hero is off screen. */
  active: boolean;
  onReady: () => void;
};

// Pavilion proportions, in metres. Panels keep the photos' own 16:9 shape.
const PANEL_W = 3.2;
const PANEL_H = 1.8;
const PANEL_Y = 1.4;
const RADIUS = 4.75;
const PANELS = 8;
const TOP_Y = 2.65;
const AUTO_TURN = 0.11; // radians per second
const DRAG_FRICTION = 2.4;

const GOLD = "#b98b45";
const CHAMPAGNE = "#e7c98a";
const GRAPHITE = "#202630";
const INK = "#08090b";

function Pavilion({ slides, mirrored = false }: { slides: string[]; mirrored?: boolean }) {
  const textures = useTexture(slides);
  useMemo(() => {
    for (const t of textures) {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
    }
  }, [textures]);

  const gold = useMemo(
    () => new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.28 }),
    [],
  );
  const back = useMemo(
    () => new THREE.MeshStandardMaterial({ color: GRAPHITE, metalness: 0.6, roughness: 0.5 }),
    [],
  );

  return (
    <group scale={[1, mirrored ? -1 : 1, 1]}>
      {Array.from({ length: PANELS }, (_, i) => {
        const a = (i / PANELS) * Math.PI * 2;
        const postA = ((i + 0.5) / PANELS) * Math.PI * 2;
        const map = textures[i % textures.length];
        return (
          <group key={i}>
            <group position={[Math.sin(a) * RADIUS, PANEL_Y, Math.cos(a) * RADIUS]} rotation-y={a}>
              {/* gold frame */}
              <mesh position-z={-0.05} material={gold}>
                <boxGeometry args={[PANEL_W + 0.12, PANEL_H + 0.12, 0.06]} />
              </mesh>
              {/* the photograph, whole and in its own colours */}
              {map ? (
                <mesh>
                  <planeGeometry args={[PANEL_W, PANEL_H]} />
                  <meshBasicMaterial map={map} toneMapped={false} color={mirrored ? "#8a8a8a" : "#ffffff"} />
                </mesh>
              ) : null}
              {/* plain back, so a photo is never seen reversed */}
              <mesh position-z={-0.085} rotation-y={Math.PI} material={back}>
                <planeGeometry args={[PANEL_W, PANEL_H]} />
              </mesh>
            </group>
            <mesh
              position={[Math.sin(postA) * RADIUS, TOP_Y / 2, Math.cos(postA) * RADIUS]}
              material={gold}
            >
              <cylinderGeometry args={[0.028, 0.028, TOP_Y, 10]} />
            </mesh>
          </group>
        );
      })}
      <mesh position-y={TOP_Y} rotation-x={Math.PI / 2} material={gold}>
        <torusGeometry args={[RADIUS, 0.035, 10, 96]} />
      </mesh>
      <mesh position-y={0.04} rotation-x={Math.PI / 2} material={gold}>
        <torusGeometry args={[RADIUS, 0.035, 10, 96]} />
      </mesh>
    </group>
  );
}

/** A hanging square frame, echoing the shape of the company's logo mark. */
function HangingFrame({ turning }: { turning: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => {
    const outer = 1.05;
    const inner = 0.68;
    const shape = new THREE.Shape();
    shape.moveTo(-outer, -outer);
    shape.lineTo(outer, -outer);
    shape.lineTo(outer, outer);
    shape.lineTo(-outer, outer);
    shape.closePath();
    const hole = new THREE.Path();
    hole.moveTo(-inner, -inner);
    hole.lineTo(-inner, inner);
    hole.lineTo(inner, inner);
    hole.lineTo(inner, -inner);
    hole.closePath();
    shape.holes.push(hole);
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: 0.6,
      bevelEnabled: true,
      bevelSize: 0.04,
      bevelThickness: 0.04,
      bevelSegments: 3,
    });
    g.center();
    return g;
  }, []);

  useFrame((state, delta) => {
    const m = ref.current;
    if (!m) return;
    if (turning) m.rotation.y -= Math.min(delta, 0.05) * 0.35;
    m.position.y = 4.15 + Math.sin(state.clock.elapsedTime * 0.7) * 0.08;
  });

  return (
    <mesh ref={ref} geometry={geometry} position={[0, 4.15, 0]} rotation={[0.35, 0.6, 0.2]}>
      <meshStandardMaterial color={CHAMPAGNE} metalness={1} roughness={0.18} />
    </mesh>
  );
}

function Stage({ slides, input, autoTurn, onReady }: Omit<Props, "active">) {
  const pavilion = useRef<THREE.Group>(null);
  const rig = useRef<THREE.Group>(null);
  const look = useMemo(() => new THREE.Vector3(), []);
  const { camera, scene, size } = useThree();

  useEffect(() => {
    scene.fog = new THREE.Fog(INK, 8, 19);
    return () => {
      scene.fog = null;
    };
  }, [scene]);

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05);
    const io = input.current;
    const aspect = size.width / Math.max(size.height, 1);
    const wide = aspect > 1.05;

    // Framing: beside the headline on wide screens, beneath it on tall ones.
    const camZ = wide ? 10.8 : 17;
    const camY = wide ? 1.9 : 2.3;
    const lookY = wide ? 1.55 : 3.9;
    const offsetX = wide ? Math.min(Math.max((aspect - 1) * 3.4, 0), 2.7) : 0;

    const px = io ? io.pointerX : 0;
    const py = io ? io.pointerY : 0;
    camera.position.x += (px * 0.7 - camera.position.x) * Math.min(d * 2.5, 1);
    camera.position.y += (camY - py * 0.35 - camera.position.y) * Math.min(d * 2.5, 1);
    camera.position.z += (camZ - camera.position.z) * Math.min(d * 4, 1);
    look.set(0, lookY, 0);
    camera.lookAt(look);

    const fog = scene.fog;
    if (fog instanceof THREE.Fog) {
      fog.near = camZ - 3.2;
      fog.far = camZ + 7.5;
    }

    if (rig.current) rig.current.position.x += (offsetX - rig.current.position.x) * Math.min(d * 4, 1);

    const p = pavilion.current;
    if (p) {
      let turn = autoTurn ? AUTO_TURN * d : 0;
      if (io) {
        turn += io.dragDelta;
        io.dragDelta = 0;
        turn += io.dragVelocity * d;
        io.dragVelocity *= Math.max(0, 1 - DRAG_FRICTION * d);
      }
      p.rotation.y += turn;
    }
  });

  return (
    <>
      <Environment resolution={128} frames={1}>
        <color attach="background" args={["#05060a"]} />
        <Lightformer form="rect" intensity={5} color="#fff1d0" position={[0, 6, 2]} scale={[10, 3, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={3} color={CHAMPAGNE} position={[-7, 2, 3]} scale={[2, 8, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={3} color={GOLD} position={[7, 2, 3]} scale={[2, 8, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="ring" intensity={2} color="#ffffff" position={[0, 2, 9]} scale={4} />
      </Environment>

      <pointLight position={[0, 1.6, 0]} intensity={40} distance={14} color={CHAMPAGNE} />

      <group ref={rig}>
        <group ref={pavilion} rotation-y={0.35}>
          <Suspense fallback={null}>
            <Pavilion slides={slides} />
            <Pavilion slides={slides} mirrored />
            <Ready onReady={onReady} />
          </Suspense>
        </group>
        <HangingFrame turning={autoTurn} />

        {/* polished hall floor: the mirrored pavilion shows through it as a reflection */}
        <mesh rotation-x={-Math.PI / 2}>
          <circleGeometry args={[40, 64]} />
          <meshStandardMaterial color="#0b0d11" metalness={0.85} roughness={0.42} transparent opacity={0.8} />
        </mesh>
        <mesh rotation-x={-Math.PI / 2} position-y={0.012}>
          <ringGeometry args={[RADIUS + 0.9, RADIUS + 0.93, 128]} />
          <meshBasicMaterial color={GOLD} transparent opacity={0.55} />
        </mesh>
        <mesh rotation-x={-Math.PI / 2} position-y={0.012}>
          <ringGeometry args={[RADIUS + 2.4, RADIUS + 2.42, 128]} />
          <meshBasicMaterial color={GOLD} transparent opacity={0.28} />
        </mesh>

        <Sparkles count={70} scale={[16, 5, 16]} position={[0, 2.6, 0]} size={2.2} speed={autoTurn ? 0.3 : 0} color={CHAMPAGNE} opacity={0.7} />
      </group>
    </>
  );
}

function Ready({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    onReady();
  });
  return null;
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function HeroScene({ slides, input, autoTurn, active, onReady }: Props) {
  return (
    <SceneBoundary>
      <Canvas
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, 1.9, 10.8], fov: 35, near: 1, far: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Stage slides={slides} input={input} autoTurn={autoTurn} onReady={onReady} />
      </Canvas>
    </SceneBoundary>
  );
}
