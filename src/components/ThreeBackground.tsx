import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeBackgroundProps {
  darkMode: boolean;
}

export const ThreeBackground: React.FC<ThreeBackgroundProps> = ({ darkMode }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL per Three.js skill instructions
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 32;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // 2. Meshes: Geometric wireframe structures inspired by reference portfolio
    const group = new THREE.Group();
    scene.add(group);

    // Color theme matching Mohammed's palette (warm amber, emerald, sapphire)
    const primaryWireColor = darkMode ? 0xf59e0b : 0xd97706; // Amber
    const secondaryWireColor = darkMode ? 0x10b981 : 0x059669; // Emerald
    const tertiaryWireColor = darkMode ? 0x3b82f6 : 0x2563eb; // Sapphire

    // Shape 1: Torus Knot (Hero Left)
    const torusKnotGeo = new THREE.TorusKnotGeometry(7, 1.8, 80, 16);
    const torusKnotMat = new THREE.MeshBasicMaterial({
      color: primaryWireColor,
      wireframe: true,
      transparent: true,
      opacity: darkMode ? 0.22 : 0.16,
    });
    const torusKnotMesh = new THREE.Mesh(torusKnotGeo, torusKnotMat);
    torusKnotMesh.position.set(-20, -6, -5);
    group.add(torusKnotMesh);

    // Shape 2: Large Icosahedron (Top Right)
    const icosaGeo = new THREE.IcosahedronGeometry(9, 1);
    const icosaMat = new THREE.MeshBasicMaterial({
      color: secondaryWireColor,
      wireframe: true,
      transparent: true,
      opacity: darkMode ? 0.20 : 0.14,
    });
    const icosaMesh = new THREE.Mesh(icosaGeo, icosaMat);
    icosaMesh.position.set(22, 10, -8);
    group.add(icosaMesh);

    // Shape 3: Dodecahedron (Bottom Right)
    const dodecaGeo = new THREE.DodecahedronGeometry(5.5, 1);
    const dodecaMat = new THREE.MeshBasicMaterial({
      color: tertiaryWireColor,
      wireframe: true,
      transparent: true,
      opacity: darkMode ? 0.18 : 0.12,
    });
    const dodecaMesh = new THREE.Mesh(dodecaGeo, dodecaMat);
    dodecaMesh.position.set(16, -14, -2);
    group.add(dodecaMesh);

    // Shape 4: Subtle Floating Constellation Particles
    const particleCount = isSoftwareGl ? 80 : 250;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 80;
      positions[i + 1] = (Math.random() - 0.5) * 60;
      positions[i + 2] = (Math.random() - 0.5) * 40;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: darkMode ? 0xfbbf24 : 0x78716c,
      size: isSoftwareGl ? 1.0 : 1.5,
      transparent: true,
      opacity: darkMode ? 0.35 : 0.22,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 3. Mouse Interaction & Parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // 4. Resize Listener
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    // 5. Animation Loop with Software WebGL Guard (per threejs skill instructions)
    let animationFrameId = 0;
    let timeoutId = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          timeoutId = window.setTimeout(poll, 8);
        } else {
          gl.deleteSync(sync);
          timeoutId = window.setTimeout(cb, 60); // 60ms throttle on software
        }
      };
      timeoutId = window.setTimeout(poll, 8);
    }

    let lastTime = performance.now();

    function renderLoop() {
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // Smooth inertia towards cursor
      targetX += (mouseX * 4 - targetX) * 0.04;
      targetY += (mouseY * 3 - targetY) * 0.04;

      group.position.x = targetX * 0.5;
      group.position.y = targetY * 0.5;

      // Slow elegant geometric rotation
      torusKnotMesh.rotation.x += delta * 0.25;
      torusKnotMesh.rotation.y += delta * 0.35;

      icosaMesh.rotation.x += delta * 0.2;
      icosaMesh.rotation.z += delta * 0.3;

      dodecaMesh.rotation.y += delta * 0.3;
      dodecaMesh.rotation.x += delta * 0.15;

      particles.rotation.y += delta * 0.04;
      particles.rotation.x += delta * 0.02;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(renderLoop);
      } else {
        animationFrameId = requestAnimationFrame(renderLoop);
      }
    }

    renderLoop();

    // 6. Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (timeoutId) clearTimeout(timeoutId);

      torusKnotGeo.dispose();
      torusKnotMat.dispose();
      icosaGeo.dispose();
      icosaMat.dispose();
      dodecaGeo.dispose();
      dodecaMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [darkMode]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
};
