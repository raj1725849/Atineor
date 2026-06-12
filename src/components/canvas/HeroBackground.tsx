'use client';
import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec2 uResolution;
  varying vec2 vUv;

  // Organic Simplex Noise
  vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
  float snoise(vec2 v){
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
             -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx) ;
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
    + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
      dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0 ;
    vec3 h = abs(x) - 0.5 ;
    vec3 a0 = x - floor(x + 0.5);
    vec3 g = sin(h) - 0.5;
    vec3 norm = 1.79284291400159 - 0.85373472095314 * ( a0*a0 + g*g );
    vec3 r = a0 * vec3(norm.x, norm.z, norm.y) + g * vec3(norm.y, norm.x, norm.z);
    vec3 v1 = vec3( dot(r.x,x0), dot(r.y,x12.xy), dot(r.z,x12.zw) );
    return 130.0 * dot(m, v1);
  }

  void main() {
    vec2 uv = vUv;
    float n1 = snoise(vec2(uv.x * 1.5 + uTime * 0.1, uv.y * 1.2 + uTime * 0.05));
    float n2 = snoise(vec2(uv.x * 2.0 - uTime * 0.05, uv.y * 1.8 + uTime * 0.03));
    
    vec3 color1 = vec3(0.02, 0.04, 0.15); // Deep navy
    vec3 color2 = vec3(0.18, 0.42, 1.00); // Electric blue
    vec3 color3 = vec3(0.01, 0.01, 0.02); // Near black

    vec3 finalColor = mix(color3, mix(color1, color2, n1 * 0.5 + 0.5), n2 * 0.5 + 0.5);
    gl_FragColor = vec4(finalColor, 0.7);
  }
`;

function ShaderBackgroundMaterial() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  const uniforms = useRef({
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(800, 600) }
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms.current}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

export default function HeroBackground() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
  }, []);

  if (reducedMotion) return <div className="absolute inset-0 bg-[#0A0A0A] opacity-100" />;

  return (
    <div className="absolute inset-0 w-full h-full z-0 opacity-70 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 1.5]}>
        <ShaderBackgroundMaterial />
      </Canvas>
    </div>
  );
}
