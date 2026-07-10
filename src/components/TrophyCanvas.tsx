import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function TrophyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight || 450;

    // 1. Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050816, 0.03);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 7.5);
    camera.lookAt(0, 0, 0);

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.5;
    container.appendChild(renderer.domElement);

    // 3. Directional Lights & Point Lights (sweeping color spotlights to create "HDR-like" shimmering refraction)
    const ambientLight = new THREE.AmbientLight(0x04060d, 1.0);
    scene.add(ambientLight);

    const blueSpot = new THREE.PointLight(0x00f0ff, 8, 12);
    blueSpot.position.set(-3, 3, 2);
    scene.add(blueSpot);

    const purpleSpot = new THREE.PointLight(0xbd00ff, 8, 12);
    purpleSpot.position.set(3, 3, 2);
    scene.add(purpleSpot);

    const goldSpot = new THREE.DirectionalLight(0xffaa00, 2.5);
    goldSpot.position.set(0, 4, -2);
    scene.add(goldSpot);

    // 4. Glass and Base Materials
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.25,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.9, // High light transmission for glass look
      thickness: 1.5,     // Thickness of the glass refracting layer
      ior: 1.5,          // Index of refraction for realistic glass warping
      specularIntensity: 1.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      flatShading: true,
    });

    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x111625,
      roughness: 0.15,
      metalness: 0.9,
    });

    const goldRingMat = new THREE.MeshStandardMaterial({
      color: 0xffaa00,
      metalness: 0.95,
      roughness: 0.1,
      emissive: 0xffaa00,
      emissiveIntensity: 0.2,
    });

    // 5. Build Trophy 1: STAR OF THE QUARTER (Left side, X = -1.6)
    const trophy1Group = new THREE.Group();
    trophy1Group.position.set(-1.6, -0.4, 0);

    // Dark Pedestal Base
    const base1Geo = new THREE.CylinderGeometry(0.6, 0.7, 0.35, 12);
    const base1 = new THREE.Mesh(base1Geo, baseMat);
    trophy1Group.add(base1);

    // Star Stem Prism
    const stem1Geo = new THREE.ConeGeometry(0.35, 1.8, 5); // 5-sided pyramid
    const stem1 = new THREE.Mesh(stem1Geo, glassMat);
    stem1.position.y = 1.0;
    trophy1Group.add(stem1);

    // Golden Star Crown
    const starGeo = new THREE.OctahedronGeometry(0.3, 0);
    const starCrown = new THREE.Mesh(starGeo, goldRingMat);
    starCrown.position.set(0, 1.9, 0);
    trophy1Group.add(starCrown);

    scene.add(trophy1Group);

    // 6. Build Trophy 2: OPERATIONAL EXCELLENCE (Right side, X = 1.6)
    const trophy2Group = new THREE.Group();
    trophy2Group.position.set(1.6, -0.4, 0);

    // Square Pedestal Base
    const base2Geo = new THREE.BoxGeometry(1.1, 0.35, 1.1);
    const base2 = new THREE.Mesh(base2Geo, baseMat);
    trophy2Group.add(base2);

    // Refracting Glass Octahedron Pillar
    const stem2Geo = new THREE.OctahedronGeometry(0.75, 0); // faceted crystal shape
    const stem2 = new THREE.Mesh(stem2Geo, glassMat);
    stem2.position.y = 0.9;
    trophy2Group.add(stem2);

    // Surrounding Golden Ring
    const ringGeo = new THREE.TorusGeometry(0.9, 0.04, 8, 32);
    const goldenRing = new THREE.Mesh(ringGeo, goldRingMat);
    goldenRing.position.set(0, 0.9, 0);
    goldenRing.rotation.y = Math.PI / 4;
    trophy2Group.add(goldenRing);

    scene.add(trophy2Group);

    // 7. Ambient Floating Sparkles
    const particleCount = 60;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      pPos[i] = (Math.random() - 0.5) * 6;     // x
      pPos[i + 1] = -1.0 + Math.random() * 3.5; // y
      pPos[i + 2] = (Math.random() - 0.5) * 4;  // z
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xffaa00,
      size: 0.05,
      transparent: true,
      opacity: 0.8,
    });
    const sparkles = new THREE.Points(pGeo, pMat);
    scene.add(sparkles);

    // 8. Animation & Rendering Loop
    let animationId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // Rotate trophies slowly in opposite directions
      trophy1Group.rotation.y = elapsed * 0.25;
      trophy2Group.rotation.y = -elapsed * 0.25;

      // Animate golden elements
      starCrown.rotation.x = elapsed * 0.8;
      goldenRing.rotation.x = Math.sin(elapsed) * 0.5;

      // Pulse spotlight coordinates to swipe colors over glass refracting meshes
      blueSpot.position.x = -3 + Math.sin(elapsed * 1.2) * 2;
      blueSpot.position.y = 2 + Math.cos(elapsed * 0.8) * 1.5;

      purpleSpot.position.x = 3 - Math.sin(elapsed * 1.0) * 2;
      purpleSpot.position.y = 2 + Math.sin(elapsed * 1.4) * 1.5;

      // Make trophies float slightly
      trophy1Group.position.y = -0.4 + Math.sin(elapsed * 1.3) * 0.06;
      trophy2Group.position.y = -0.4 + Math.sin(elapsed * 1.5 + 2) * 0.06;

      // Float sparkles upwards
      const posArr = pGeo.attributes.position.array as Float32Array;
      for (let i = 1; i < particleCount * 3; i += 3) {
        posArr[i] += 0.003; // rise
        if (posArr[i] > 2.5) {
          posArr[i] = -1.0; // reset
        }
      }
      pGeo.attributes.position.needsUpdate = true;

      // Camera orbital hover
      camera.position.x = Math.sin(elapsed * 0.2) * 0.5;

      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };

    animate();

    // 9. Resize support
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height || 450;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();

      // Memory release
      base1Geo.dispose();
      stem1Geo.dispose();
      starGeo.dispose();
      base2Geo.dispose();
      stem2Geo.dispose();
      ringGeo.dispose();
      pGeo.dispose();

      glassMat.dispose();
      baseMat.dispose();
      goldRingMat.dispose();
      pMat.dispose();

      trophy1Group.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose();
          if (Array.isArray(child.material)) {
            child.material.forEach((m) => m.dispose());
          } else {
            child.material.dispose();
          }
        }
      });

      trophy2Group.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose();
          if (Array.isArray(child.material)) {
            child.material.forEach((m) => m.dispose());
          } else {
            child.material.dispose();
          }
        }
      });

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[350px] md:min-h-[450px] relative pointer-events-none select-none z-0"
      aria-hidden="true"
    />
  );
}
