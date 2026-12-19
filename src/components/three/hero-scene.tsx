import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrthographicCamera } from "@react-three/drei/core/OrthographicCamera";
import { RoundedBox } from "@react-three/drei/core/RoundedBox";
import { useEffect, useMemo, useRef, useState } from "react";
import { AdditiveBlending, ExtrudeGeometry, Group, Shape } from "three";
import { boardTexture } from "./board-texture";
import { fragmentShader, vertexShader } from "./board-shader";

type SceneProps = { playing: boolean; onReady: (ready: boolean) => void };

function plate() {
  const shape = new Shape();
  const size = 1.68;
  const radius = 0.175;
  const center = size - radius;
  shape.absarc(center, center, radius, 0, Math.PI / 2);
  shape.absarc(-center, center, radius, Math.PI / 2, Math.PI);
  shape.absarc(-center, -center, radius, Math.PI, 1.5 * Math.PI);
  shape.absarc(center, -center, radius, 1.5 * Math.PI, Math.PI * 2);
  shape.closePath();
  return new ExtrudeGeometry(shape, {
    depth: 0.122,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 4,
    curveSegments: 9,
  }).center();
}

const halo = `
  varying vec2 vUv;
  void main(){
    float d = length(vUv-.5)*2.;
    float a = max(0.,1.-d);
    gl_FragColor = vec4(.01, .56, 1., 1.18*a*a);
  }`;
const haloVertex = `
  varying vec2 vUv;
  void main(){
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }`;

function Glow({ y }: { y: number }) {
  return (
    <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[4.7, 4.7]} />
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
        vertexShader={haloVertex}
        fragmentShader={halo}
      />
    </mesh>
  );
}

function Chip() {
  return (
    <group position={[0, 0.2, 0]}>
      <RoundedBox
        args={[1.08, 0.21, 1.08]}
        radius={0.055}
        smoothness={2}
        bevelSegments={2}
      >
        <meshStandardMaterial
          color="#133676"
          roughness={0.28}
          metalness={0.6}
        />
      </RoundedBox>
      <RoundedBox
        args={[0.97, 0.08, 0.97]}
        position-y={0.11}
        radius={0.028}
        smoothness={2}
        bevelSegments={2}
      >
        <meshBasicMaterial color="#77f9ff" />
      </RoundedBox>
    </group>
  );
}

function Stack({
  playing,
  onReady,
  onLoss,
}: SceneProps & { onLoss: (lost: boolean) => void }) {
  const stack = useRef<Group>(null);
  const satellites = useRef<Group>(null);
  const canvas = useThree((state) => state.gl.domElement);
  const invalidate = useThree((state) => state.invalidate);
  const motion = useRef({ time: 0, x: 0, y: 0, spin: 0, ready: false });
  const geometry = useMemo(() => plate(), []);
  const uniforms = useMemo(() => {
    const circuit = boardTexture(false);
    return [boardTexture(true), circuit, circuit].map((value, i) => ({
      artwork: { value },
      layer: { value: i },
    }));
  }, []);

  useEffect(
    () => () => {
      geometry.dispose();
      uniforms[0].artwork.value.dispose();
      uniforms[1].artwork.value.dispose();
    },
    [geometry, uniforms],
  );

  useEffect(() => {
    let lastX: number | undefined;
    const state = motion.current;
    const move = (e: PointerEvent) => {
      if (lastX !== undefined) {
        state.spin += (e.clientX - lastX) * 0.01;
        lastX = e.clientX;
      }
      state.x = (e.clientX / innerWidth - 0.5) * 0.34;
      state.y = (e.clientY / innerHeight - 0.5) * 0.17;
    };
    const down = (e: PointerEvent) => {
      canvas.setPointerCapture(e.pointerId);
      lastX = e.clientX;
    };
    const up = () => {
      lastX = undefined;
    };
    if (!playing) return;
    window.addEventListener("pointermove", move, { passive: true });
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("lostpointercapture", up);
    return () => {
      window.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("lostpointercapture", up);
    };
  }, [canvas, playing]);

  useEffect(() => {
    const state = motion.current;
    const lost = () => {
      state.ready = false;
      onLoss(true);
      onReady(false);
    };
    const restored = () => {
      onLoss(false);
      invalidate();
    };
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    return () => {
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
    };
  }, [canvas, invalidate, onLoss, onReady]);

  useFrame(({ size, gl }, delta) => {
    const group = stack.current!;
    const state = motion.current;
    if (!state.ready) {
      if (gl.getContext().isContextLost()) return;
      state.ready = true;
      onReady(true);
    }
    if (!playing) return;
    const dt = Math.min(delta, 0.05);
    const t = (state.time += dt);
    const scroll = Math.min(window.scrollY / size.height, 1);
    const ease = 1 - Math.exp(-6 * dt);
    group.rotation.x +=
      (0.48 + state.y + 0.17 * scroll - group.rotation.x) * ease;
    group.rotation.y +=
      (-0.71 +
        state.x +
        state.spin +
        0.085 * Math.sin(t * 0.37) +
        scroll * 0.85 -
        group.rotation.y) *
      ease;
    group.position.y = 0.055 * Math.sin(t * 1.05) - 0.42 * scroll;
    const gap = 1.14 + 0.036 * Math.sin(t * 1.2) + 0.39 * scroll;
    group.children[0].position.y = gap;
    group.children[2].position.y = -gap;
    satellites.current!.children.forEach((cube, i) => {
      cube.rotation.y += (i % 2 ? 0.2 : -0.18) * dt;
      cube.rotation.z += 0.085 * dt;
      cube.position.y += 0.065 * dt * Math.cos(t + i * 2);
    });
  });
  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[3, 5, 4]} intensity={3.1} color="#d1f4ff" />
      <directionalLight position={[-4, 2, -1]} intensity={4} color="#2a8bff" />
      <group ref={stack} rotation={[0.48, -0.71, 0]}>
        {uniforms.map((material, i) => (
          <group key={i} position-y={(1 - i) * 1.14}>
            <mesh geometry={geometry} rotation-x={-Math.PI / 2}>
              <shaderMaterial
                uniforms={material}
                vertexShader={vertexShader}
                fragmentShader={fragmentShader}
              />
            </mesh>
            {i > 0 && (
              <>
                <Chip />
                <Glow y={0.55} />
              </>
            )}
          </group>
        ))}
        {[-1.43, 1.43].flatMap((x) =>
          [-1.43, 1.43].map((z) => (
            <mesh key={x + "-" + z} position={[x, 0, z]}>
              <cylinderGeometry args={[0.006, 0.006, 2.26, 5]} />
              <meshBasicMaterial color="#5fcaff" transparent opacity={0.65} />
            </mesh>
          )),
        )}
      </group>
      <group ref={satellites}>
        {[
          [2.14, 1.92, 0.31],
          [-2.25, 1.51, 0.21],
          [-2.25, -1.86, 0.27],
          [2.65, -0.71, 0.15],
        ].map(([x, y, s], i) => (
          <RoundedBox
            key={y}
            args={[s, s, s]}
            position={[x, y, 0]}
            rotation={[0.49, 0.6 + i, 0.23 * i]}
            radius={0.022}
            smoothness={2}
            bevelSegments={2}
          >
            <meshStandardMaterial
              color={i % 2 ? "#28a8f0" : "#307bd6"}
              roughness={0.22}
              metalness={0.46}
            />
          </RoundedBox>
        ))}
      </group>
    </>
  );
}

export default function HeroScene({ playing, onReady }: SceneProps) {
  const [lost, setLost] = useState(false);
  return (
    <Canvas
      flat
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      frameloop={playing && !lost ? "always" : "demand"}
      dpr={[1, 1.5]}
    >
      <Fit />
      <Stack playing={playing && !lost} onReady={onReady} onLoss={setLost} />
    </Canvas>
  );
}

function Fit() {
  const width = useThree((state) => state.size.width);
  return (
    <OrthographicCamera makeDefault position={[0, 0, 10]} zoom={width / 6.5} />
  );
}
