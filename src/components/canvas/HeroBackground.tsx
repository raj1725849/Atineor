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
  uniform vec2 uMouse;
  varying vec2 vUv;

  // Organic Simplex Noise
  vec3 permute(vec3 x) {
    return mod(((x * 34.0) + 1.0) * x, 289.0);
  }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187,  // (3.0-sqrt(3.0))/6.0
                        0.366025403784439,  // 0.5*(sqrt(3.0)-1.0)
                       -0.577350269189626,  // -1.0 + 2.0 * C.x
                        0.024390243902439); // 1.0 / 41.0
    
    // First corner
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v -   i + dot(i, C.xx);
    
    // Other corners
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    
    // Permutations
    i = mod(i, 289.0);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0));
    
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m ;
    m = m * m ;
    
    // Gradients
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    
    // Final result
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;
    vec2 mOffset = uMouse * 0.15;
    
    float n1 = snoise(vec2(uv.x * 1.3 + uTime * 0.06 - mOffset.x, uv.y * 1.1 + uTime * 0.04 - mOffset.y));
    float n2 = snoise(vec2(uv.x * 1.7 - uTime * 0.04 + mOffset.x * 0.5, uv.y * 1.5 + uTime * 0.03 + mOffset.y * 0.5));
    
    vec3 color1 = vec3(0.02, 0.04, 0.15); // Deep navy
    vec3 color2 = vec3(0.18, 0.42, 1.00); // Electric blue
    vec3 color3 = vec3(0.01, 0.01, 0.02); // Near black
    vec3 color4 = vec3(0.36, 0.56, 1.00); // Glowing light blue highlight

    vec3 m1 = mix(color1, color2, n1 * 0.5 + 0.5);
    vec3 m2 = mix(color3, color4, n2 * 0.5 + 0.5);
    vec3 finalColor = mix(m1, m2, (n1 + n2) * 0.25 + 0.5);
    
    // Smooth spotlight glow following the mouse position
    float distToMouse = length(uv - (uMouse * 0.5 + 0.5));
    float glow = smoothstep(0.7, 0.0, distToMouse) * 0.18;
    finalColor += color4 * glow;
    
    gl_FragColor = vec4(finalColor, 0.85);
  }
`;

function ShaderBackgroundMaterial() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      
      const targetX = state.pointer.x;
      const targetY = state.pointer.y;
      
      const currentMouse = materialRef.current.uniforms.uMouse.value;
      currentMouse.x = THREE.MathUtils.lerp(currentMouse.x, targetX, 0.05);
      currentMouse.y = THREE.MathUtils.lerp(currentMouse.y, targetY, 0.05);
    }
  });

  const uniforms = useRef({
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2(800, 600) },
    uMouse: { value: new THREE.Vector2(0, 0) }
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
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (reducedMotion) return <div className="absolute inset-0 bg-[#0A0A0A] opacity-100" />;

  return (
    <div className="absolute inset-0 w-full h-full z-0 opacity-70 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 1] }} dpr={isMobile ? 0.75 : [1, 1.5]}>
        <ShaderBackgroundMaterial />
      </Canvas>
    </div>
  );
}
