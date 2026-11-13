import React, { useEffect, useMemo, useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { z } from 'zod';
import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';

export const turntableSchema = z.object({
  stl: z.string(),
  title: z.string(),
  subtitle: z.string(),
  color: z.string(),
  background: z.string(),
  turns: z.number(),
});
type Props = z.infer<typeof turntableSchema>;

// Loads an STL from public/, centers it, sits it on the floor and scales it to about 2 units tall.
function useStl(file: string) {
  const [geo, setGeo] = useState<THREE.BufferGeometry | null>(null);
  const [handle] = useState(() => (file ? delayRender('Loading STL ' + file) : null));
  useEffect(() => {
    if (!file || handle === null) return;
    new STLLoader().load(staticFile(file), g => {
      g.computeVertexNormals();
      g.rotateX(-Math.PI / 2);            // printer files are Z-up; three.js is Y-up
      g.computeBoundingBox();
      const b = g.boundingBox!, size = new THREE.Vector3(), c = new THREE.Vector3();
      b.getSize(size); b.getCenter(c);
      g.translate(-c.x, -b.min.y, -c.z);
      const s = 2 / Math.max(size.x, size.y, size.z);
      g.scale(s, s, s);
      setGeo(g); continueRender(handle);
    }, undefined, e => { console.error(e); continueRender(handle); });
  }, [file, handle]);
  return geo;
}

const Model: React.FC<{ stl: string; color: string; turns: number }> = ({ stl, color, turns }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const geo = useStl(stl);
  const demo = useMemo(() => new THREE.TorusKnotGeometry(0.6, 0.22, 200, 32).translate(0, 1, 0), []);
  // Animation is driven only by the frame number, never by clocks, so every render is identical.
  const rot = interpolate(frame, [0, durationInFrames], [0, Math.PI * 2 * turns]);
  return (
    <mesh geometry={geo || demo} rotation={[0, rot, 0]} castShadow>
      <meshStandardMaterial color={color} roughness={0.55} metalness={0.05} />
    </mesh>
  );
};

export const Turntable: React.FC<Props> = ({ stl, title, subtitle, color, background, turns }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const pop = spring({ frame: frame - 10, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ backgroundColor: background }}>
      <ThreeCanvas width={width} height={height} shadows camera={{ position: [3.2, 2.4, 3.2], fov: 35 }}
        onCreated={({ camera }) => camera.lookAt(0, 0.9, 0)}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 6, 3]} intensity={2.2} castShadow shadow-mapSize={[2048, 2048]} />
        <directionalLight position={[-4, 2, -3]} intensity={0.6} />
        <Model stl={stl} color={color} turns={turns} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[2.2, 64]} />
          <meshStandardMaterial color="#2c2f36" roughness={0.9} />
        </mesh>
      </ThreeCanvas>
      <AbsoluteFill style={{ justifyContent: 'flex-end', padding: 70, fontFamily: 'Segoe UI, sans-serif', color: 'white',
        opacity: pop, transform: `translateY(${(1 - pop) * 30}px)` }}>
        <div style={{ fontSize: 64, fontWeight: 700 }}>{title}</div>
        <div style={{ fontSize: 34, opacity: 0.75 }}>{subtitle}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
