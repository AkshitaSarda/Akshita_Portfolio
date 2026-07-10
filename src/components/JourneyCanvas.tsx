import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface JourneyCanvasProps {
  activeStep: number; // 0 to 4 based on timeline scroll progress
}

export default function JourneyCanvas({ activeStep }: JourneyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeStepRef = useRef(activeStep);

  // Update ref immediately so rendering loop gets real-time values
  useEffect(() => {
    activeStepRef.current = activeStep;
  }, [activeStep]);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight || 500;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050816, 0.02);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 1, 9);
    camera.lookAt(0, 0, 0);

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3. Lighting
    const ambientLight = new THREE.AmbientLight(0x0e1122, 2.0);
    scene.add(ambientLight);

    const blueLight = new THREE.PointLight(0x00f0ff, 4, 15);
    blueLight.position.set(2, 2, 2);
    scene.add(blueLight);

    const purpleLight = new THREE.PointLight(0xbd00ff, 4, 15);
    purpleLight.position.set(-2, -2, 2);
    scene.add(purpleLight);

    // 4. Create the 5 Morphing / Transitioning Groups
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // Global glass wireframe material
    const getWireframeMat = (color: number) => {
      return new THREE.MeshStandardMaterial({
        color: color,
        wireframe: true,
        emissive: color,
        emissiveIntensity: 0.8,
        transparent: true,
        opacity: 0.8,
      });
    };

    const getSolidGlassMat = (color: number) => {
      return new THREE.MeshPhysicalMaterial({
        color: color,
        transparent: true,
        opacity: 0.25,
        roughness: 0.1,
        metalness: 0.9,
        transmission: 0.6,
        thickness: 1.0,
        flatShading: true,
      });
    };

    // --- STEP 0: BOOKS (Academic beginnings 2021) ---
    const step0Group = new THREE.Group();
    const bookGeo = new THREE.BoxGeometry(2.2, 0.3, 1.6);
    const bookWireMat = getWireframeMat(0x00f0ff);
    const bookGlassMat = getSolidGlassMat(0x0a1c2e);

    for (let i = 0; i < 3; i++) {
      const bookMesh = new THREE.Mesh(bookGeo, bookGlassMat);
      const wireMesh = new THREE.Mesh(bookGeo, bookWireMat);
      bookMesh.add(wireMesh);
      
      // Stack books offset
      bookMesh.position.y = -0.5 + i * 0.4;
      bookMesh.rotation.y = (i - 1) * 0.25;
      step0Group.add(bookMesh);
    }
    masterGroup.add(step0Group);

    // --- STEP 1: GRADUATION CAP (Tech Foundation 2022) ---
    const step1Group = new THREE.Group();
    const capMatWire = getWireframeMat(0xbd00ff);
    const capMatGlass = getSolidGlassMat(0x1e002a);

    // Cap Board (Flat rotated box)
    const boardGeo = new THREE.BoxGeometry(2.4, 0.08, 2.4);
    const board = new THREE.Mesh(boardGeo, capMatGlass);
    board.add(new THREE.Mesh(boardGeo, capMatWire));
    board.position.y = 0.5;
    board.rotation.y = Math.PI / 4; // Rotate to diamond
    step1Group.add(board);

    // Cap Skull (Base cylinder)
    const skullGeo = new THREE.CylinderGeometry(0.8, 0.9, 0.6, 6, 1, true);
    const skull = new THREE.Mesh(skullGeo, capMatGlass);
    skull.add(new THREE.Mesh(skullGeo, capMatWire));
    skull.position.y = 0.16;
    step1Group.add(skull);

    // Dangling Tassel (Small jointed line)
    const tasselGeo = new THREE.BoxGeometry(0.1, 0.8, 0.1);
    const tassel = new THREE.Mesh(tasselGeo, capMatWire);
    tassel.position.set(1.0, 0.0, 1.0);
    step1Group.add(tassel);
    masterGroup.add(step1Group);

    // --- STEP 2: LAPTOP / SKILLS FRAME (TCS Entry 2024) ---
    const step2Group = new THREE.Group();
    const techMatWire = getWireframeMat(0x00ffd1);
    const techMatGlass = getSolidGlassMat(0x021f19);

    // Keyboard Base
    const techBaseGeo = new THREE.BoxGeometry(2.8, 0.08, 1.8);
    const techBase = new THREE.Mesh(techBaseGeo, techMatGlass);
    techBase.add(new THREE.Mesh(techBaseGeo, techMatWire));
    techBase.position.y = -0.6;
    step2Group.add(techBase);

    // Screen Panel
    const techScreenGeo = new THREE.BoxGeometry(2.8, 1.8, 0.08);
    const techScreen = new THREE.Mesh(techScreenGeo, techMatGlass);
    techScreen.add(new THREE.Mesh(techScreenGeo, techMatWire));
    techScreen.position.set(0, 0.35, -0.85);
    techScreen.rotation.x = -Math.PI / 12; // Slight screen angle
    step2Group.add(techScreen);
    masterGroup.add(step2Group);

    // --- STEP 3: BANK BUILDING (SBI Core Banking Support) ---
    const step3Group = new THREE.Group();
    const bankMatWire = getWireframeMat(0xff007a);
    const bankMatGlass = getSolidGlassMat(0x230010);

    // Foundation Base
    const bankBaseGeo = new THREE.BoxGeometry(3.0, 0.15, 2.0);
    const bankBase = new THREE.Mesh(bankBaseGeo, bankMatGlass);
    bankBase.add(new THREE.Mesh(bankBaseGeo, bankMatWire));
    bankBase.position.y = -0.8;
    step3Group.add(bankBase);

    // Pediment Roof (Prism represented by narrow tall box)
    const roofGeo = new THREE.BoxGeometry(3.0, 0.4, 2.0);
    const roof = new THREE.Mesh(roofGeo, bankMatGlass);
    roof.add(new THREE.Mesh(roofGeo, bankMatWire));
    roof.position.y = 0.8;
    step3Group.add(roof);

    // 4 Columns
    const colGeo = new THREE.CylinderGeometry(0.12, 0.12, 1.4, 6);
    for (let i = 0; i < 4; i++) {
      const col = new THREE.Mesh(colGeo, bankMatGlass);
      col.add(new THREE.Mesh(colGeo, bankMatWire));
      col.position.set(-1.1 + i * 0.73, 0.0, 0);
      step3Group.add(col);
    }
    masterGroup.add(step3Group);

    // --- STEP 4: DATA CENTER CORE (Production Operations) ---
    const step4Group = new THREE.Group();
    const serverMatWire = getWireframeMat(0x00f0ff);
    const serverMatGlass = getSolidGlassMat(0x050e20);

    // Central Data Core Cube
    const coreGeo = new THREE.BoxGeometry(1.5, 1.5, 1.5);
    const serverCore = new THREE.Mesh(coreGeo, serverMatGlass);
    serverCore.add(new THREE.Mesh(coreGeo, serverMatWire));
    step4Group.add(serverCore);

    // Encircling cyber rings
    const ringGeo = new THREE.TorusGeometry(1.6, 0.04, 8, 36);
    const ringMat = getWireframeMat(0xbd00ff);
    
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 2;
    step4Group.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.rotation.y = Math.PI / 4;
    step4Group.add(ring2);
    masterGroup.add(step4Group);

    // 5. Floating background particles
    const particleCount = 150;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) {
      pPos[i] = (Math.random() - 0.5) * 10;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x00f0ff,
      size: 0.05,
      transparent: true,
      opacity: 0.5,
    });
    const pSystem = new THREE.Points(pGeo, pMat);
    scene.add(pSystem);

    // 6. Animation Variables
    let animationId: number;
    let clock = new THREE.Clock();

    // Store array of groups to map and lerp scales easily
    const groups = [step0Group, step1Group, step2Group, step3Group, step4Group];

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const currentStep = activeStepRef.current;

      // Rotate master node slightly for dynamic life
      masterGroup.rotation.y = elapsed * 0.2;
      masterGroup.rotation.x = Math.sin(elapsed * 0.5) * 0.1;

      // Animate background particles
      pSystem.rotation.y = -elapsed * 0.05;

      // Specific child-mesh rotations
      step4Group.rotation.z = -elapsed * 0.4; // Ring counter rotation
      serverCore.rotation.x = elapsed * 0.5;
      serverCore.rotation.y = elapsed * 0.3;

      step1Group.children[0].rotation.y = Math.PI / 4 + Math.sin(elapsed) * 0.15; // Graduation Cap sway

      // Lerp Opacity and Scales of each group based on currentStep
      groups.forEach((group, index) => {
        const isTarget = index === currentStep;
        
        // Target scale is 1.0 if selected, 0.001 if hidden (cannot be exactly 0 to avoid matrix problems)
        const targetScale = isTarget ? 1.0 : 0.001;
        const currentScale = group.scale.x;
        const nextScale = THREE.MathUtils.lerp(currentScale, targetScale, 0.08);
        
        group.scale.set(nextScale, nextScale, nextScale);

        // Control mesh opacities
        group.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            const mat = child.material as THREE.Material;
            mat.transparent = true;
            // Target opacity is 1 if target, 0 if not
            const targetOpacity = isTarget ? (child.material === serverMatGlass || child.material === capMatGlass || child.material === bookGlassMat || child.material === techMatGlass || child.material === bankMatGlass ? 0.35 : 0.9) : 0.0;
            mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, 0.08);
            mat.needsUpdate = true;
          }
        });
      });

      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };

    animate();

    // 7. Responsive scaling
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

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      
      // Cleanup geometries and materials
      bookGeo.dispose();
      boardGeo.dispose();
      skullGeo.dispose();
      tasselGeo.dispose();
      techBaseGeo.dispose();
      techScreenGeo.dispose();
      bankBaseGeo.dispose();
      roofGeo.dispose();
      colGeo.dispose();
      coreGeo.dispose();
      ringGeo.dispose();
      pGeo.dispose();

      bookWireMat.dispose();
      bookGlassMat.dispose();
      capMatWire.dispose();
      capMatGlass.dispose();
      techMatWire.dispose();
      techMatGlass.dispose();
      bankMatWire.dispose();
      bankMatGlass.dispose();
      serverMatWire.dispose();
      serverMatGlass.dispose();
      ringMat.dispose();
      pMat.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex items-center justify-center pointer-events-none select-none"
      aria-hidden="true"
    />
  );
}
