import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight || 500;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050816, 0.015);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 15); // Start slightly further back

    // 2. Renderer Setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // 3. Lights Setup
    const ambientLight = new THREE.AmbientLight(0x0b0d1b, 1.5);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0x00f0ff, 2.5);
    mainLight.position.set(5, 5, 5);
    scene.add(mainLight);

    const secondaryLight = new THREE.DirectionalLight(0xbd00ff, 2);
    secondaryLight.position.set(-5, 5, -5);
    scene.add(secondaryLight);

    const screenLight = new THREE.PointLight(0x00ffd1, 1.5, 8);
    screenLight.position.set(0, 0, 0.5);
    scene.add(screenLight);

    // 4. Laptop Model Creation (Procedural Geometries)
    const laptopGroup = new THREE.Group();

    // Laptop Base
    const baseGeo = new THREE.BoxGeometry(4.2, 0.15, 3.0);
    const metalMaterial = new THREE.MeshStandardMaterial({
      color: 0x111625,
      metalness: 0.9,
      roughness: 0.15,
      flatShading: true,
    });
    const base = new THREE.Mesh(baseGeo, metalMaterial);
    base.position.y = -1.2;
    laptopGroup.add(base);

    // Keyboard Trackpad (Indented Mesh)
    const trackpadGeo = new THREE.BoxGeometry(1.2, 0.01, 0.8);
    const trackpadMat = new THREE.MeshStandardMaterial({
      color: 0x0a0d16,
      roughness: 0.4,
    });
    const trackpad = new THREE.Mesh(trackpadGeo, trackpadMat);
    trackpad.position.set(0, -1.12, 0.8);
    laptopGroup.add(trackpad);

    // Screen Lid Group (for hinging/rotating)
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, -1.12, -1.4); // Positioned at hinge

    // Laptop Lid
    const lidGeo = new THREE.BoxGeometry(4.2, 2.8, 0.12);
    const lid = new THREE.Mesh(lidGeo, metalMaterial);
    lid.position.y = 1.35; // Center of screen
    lid.position.z = 0.06;
    lidGroup.add(lid);

    // Laptop Screen (The Inner Display Panel)
    const screenGeo = new THREE.PlaneGeometry(3.9, 2.5);

    // Create a 2D canvas texture dynamically to render terminal lines
    const textCanvas = document.createElement('canvas');
    textCanvas.width = 512;
    textCanvas.height = 328;
    const ctx = textCanvas.getContext('2d');
    
    // Initial display painting
    const drawScreenContent = () => {
      if (!ctx) return;
      ctx.fillStyle = '#050711';
      ctx.fillRect(0, 0, 512, 328);

      // Neon grid lines in background
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.15)';
      ctx.lineWidth = 1;
      const step = 20;
      for (let i = 0; i < 512; i += step) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 328);
        ctx.stroke();
      }
      for (let j = 0; j < 328; j += step) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(512, j);
        ctx.stroke();
      }

      // Console scanlines
      ctx.fillStyle = 'rgba(0, 255, 209, 0.05)';
      for (let y = 0; y < 328; y += 4) {
        ctx.fillRect(0, y, 512, 2);
      }

      // Title Text
      ctx.fillStyle = '#00ffd1';
      ctx.font = 'bold 30px "Space Grotesk", sans-serif';
      ctx.shadowColor = '#00ffd1';
      ctx.shadowBlur = 8;
      ctx.fillText('> AKSHITA SARDA', 35, 70);

      // Job Title
      ctx.fillStyle = '#ffffff';
      ctx.font = '20px "Inter", sans-serif';
      ctx.shadowBlur = 0;
      ctx.fillText('SYSTEM ENGINEER', 35, 115);

      // Subtitle
      ctx.fillStyle = '#bd00ff';
      ctx.font = 'bold 16px "JetBrains Mono", monospace';
      ctx.fillText('TCS | SBI CORE BANKING Support', 35, 150);

      // Terminal logs mock
      ctx.fillStyle = '#8e96aa';
      ctx.font = '13px "JetBrains Mono", monospace';
      ctx.fillText('SYSTEM STATUS: ONLINE (99.99% SLA)', 35, 200);
      ctx.fillText('ACTIVE TASKS: EOD/SOD Batch Monitoring', 35, 225);
      ctx.fillText('DIAGNOSTICS: Shell automations loaded', 35, 250);
      ctx.fillText('DB PORTALS: SQL clusters connected', 35, 275);
      
      // Cursor blinking
      if (Math.floor(Date.now() / 500) % 2 === 0) {
        ctx.fillStyle = '#00ffd1';
        ctx.fillRect(355, 137, 12, 18);
      }
    };

    drawScreenContent();
    const screenTexture = new THREE.CanvasTexture(textCanvas);
    const screenMat = new THREE.MeshBasicMaterial({
      map: screenTexture,
      toneMapped: false,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 1.35, 0.13); // Centered on lid
    lidGroup.add(screenMesh);

    // Keyboard Area Grid
    const keyboardGeo = new THREE.PlaneGeometry(3.6, 1.4);
    const kbCanvas = document.createElement('canvas');
    kbCanvas.width = 256;
    kbCanvas.height = 128;
    const kbCtx = kbCanvas.getContext('2d');
    if (kbCtx) {
      kbCtx.fillStyle = '#0a0d16';
      kbCtx.fillRect(0, 0, 256, 128);
      kbCtx.strokeStyle = '#00f0ff';
      kbCtx.lineWidth = 1;
      // Draw simulated keys
      for (let i = 8; i < 248; i += 18) {
        for (let j = 8; j < 120; j += 16) {
          kbCtx.strokeRect(i, j, 14, 12);
        }
      }
    }
    const kbTexture = new THREE.CanvasTexture(kbCanvas);
    const kbMat = new THREE.MeshStandardMaterial({
      map: kbTexture,
      roughness: 0.3,
      metalness: 0.5,
    });
    const keyboardMesh = new THREE.Mesh(keyboardGeo, kbMat);
    keyboardMesh.rotation.x = -Math.PI / 2;
    keyboardMesh.position.set(0, -1.04, 0.1);
    laptopGroup.add(keyboardMesh);

    // Initial rotation of lid (slightly open)
    lidGroup.rotation.x = Math.PI / 2.3; // Opens lid
    laptopGroup.add(lidGroup);

    laptopGroup.position.set(0, 0.3, 0);
    scene.add(laptopGroup);

    // 5. Particle System Setup (Floating workspace ambiance)
    const particleCount = 280;
    const particlesGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const frequencies = new Float32Array(particleCount);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 16;     // x
      positions[i + 1] = (Math.random() - 0.5) * 10; // y
      positions[i + 2] = (Math.random() - 0.5) * 10; // z
      speeds[i / 3] = 0.005 + Math.random() * 0.015;
      frequencies[i / 3] = 0.5 + Math.random() * 2.0;
    }

    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Custom Canvas dynamic particle point texture (soft glow)
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 16;
    pCanvas.height = 16;
    const pCtx = pCanvas.getContext('2d');
    if (pCtx) {
      const grad = pCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, 'rgba(0, 240, 255, 1)');
      grad.addColorStop(0.3, 'rgba(0, 240, 255, 0.4)');
      grad.addColorStop(1, 'rgba(0, 240, 255, 0)');
      pCtx.fillStyle = grad;
      pCtx.fillRect(0, 0, 16, 16);
    }
    const pTexture = new THREE.CanvasTexture(pCanvas);

    const particlesMat = new THREE.PointsMaterial({
      size: 0.15,
      map: pTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particleSystem = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleSystem);

    // 6. Interactive Mouse Movement variables
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const handleMouseMove = (event: MouseEvent) => {
      // Normalize coordinate: -0.5 to 0.5
      target.x = (event.clientX / window.innerWidth) - 0.5;
      target.y = (event.clientY / window.innerHeight) - 0.5;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 7. Animations & Render Loop
    let animationId: number;
    let cameraIntroZ = 22; // Starts far away
    let clock = new THREE.Clock();

    const animate = () => {
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Camera Intro Fly-in
      if (cameraIntroZ > 12) {
        cameraIntroZ -= 0.1;
      }
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, cameraIntroZ, 0.08);

      // Smooth mouse parallax interpolation
      current.x = THREE.MathUtils.lerp(current.x, target.x, 0.05);
      current.y = THREE.MathUtils.lerp(current.y, target.y, 0.05);

      laptopGroup.rotation.y = elapsed * 0.15 + current.x * 0.4;
      laptopGroup.rotation.x = current.y * 0.2;

      // Slight floating effect (sin wave)
      laptopGroup.position.y = 0.3 + Math.sin(elapsed * 1.5) * 0.12;

      // Update screen content for cursor blink & occasional refresh
      drawScreenContent();
      screenTexture.needsUpdate = true;

      // Animate Particles
      const posArr = particlesGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        // Float upwards
        posArr[i3 + 1] += speeds[i];
        // Side-to-side sway using sin wave
        posArr[i3] += Math.sin(elapsed * frequencies[i] + i) * 0.002;

        // Reset if particles go out of vertical screen boundaries
        if (posArr[i3 + 1] > 5) {
          posArr[i3 + 1] = -5;
          posArr[i3] = (Math.random() - 0.5) * 16;
        }
      }
      particlesGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };

    animate();

    // 8. Responsive Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height || 500;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
    });
    resizeObserver.observe(container);

    // Cleanup function
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      
      // Memory cleanup
      baseGeo.dispose();
      trackpadGeo.dispose();
      lidGeo.dispose();
      screenGeo.dispose();
      keyboardGeo.dispose();
      particlesGeo.dispose();
      metalMaterial.dispose();
      trackpadMat.dispose();
      screenMat.dispose();
      kbMat.dispose();
      particlesMat.dispose();
      screenTexture.dispose();
      kbTexture.dispose();
      pTexture.dispose();
      textCanvas.remove();
      kbCanvas.remove();
      pCanvas.remove();
      
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      id="hero-3d-container"
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
      aria-label="3D holographic workspace"
    />
  );
}
