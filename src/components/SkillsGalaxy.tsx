import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { SKILLS } from '../data';

interface SkillsGalaxyProps {
  onSelectSkill: (skillName: string) => void;
}

export default function SkillsGalaxy({ onSelectSkill }: SkillsGalaxyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const callbackRef = useRef(onSelectSkill);

  // Sync callback ref immediately
  useEffect(() => {
    callbackRef.current = onSelectSkill;
  }, [onSelectSkill]);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight || 500;

    // 1. Scene & Fog Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050816, 0.02);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 5, 11);
    camera.lookAt(0, 0, -1);

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3. Lights
    const ambientLight = new THREE.AmbientLight(0x0a0c1a, 1.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x00f0ff, 5, 20);
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);

    // 4. Central Galaxy Core (Glowing Sun/Nucleus)
    const coreGeo = new THREE.SphereGeometry(0.8, 16, 16);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.8,
    });
    const galaxyCore = new THREE.Mesh(coreGeo, coreMat);
    scene.add(galaxyCore);

    // Core orbital glowing rings
    const ringGeo = new THREE.RingGeometry(1.0, 1.05, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xbd00ff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.4,
    });
    const coreRing = new THREE.Mesh(ringGeo, ringMat);
    coreRing.rotation.x = Math.PI / 2;
    scene.add(coreRing);

        // 5. Create Skill Spheres (Planets) in Orbits
    const planetsGroup = new THREE.Group();
    scene.add(planetsGroup);

    const planetGeo = new THREE.SphereGeometry(0.35, 16, 16);
    const planetColors = [
      0x00ffd1, // SQL
      0x00f0ff, // Linux
      0xbd00ff, // Unix
      0xff007a, // Shell Scripting
      0x00f0ff, // Autosys
      0xbd00ff, // Java
      0x00ffd1, // HTML
      0xff007a, // CSS
      0x00ffd1, // Incident Management
      0x39ff14  // Banking Operations
    ];

    const planetMeshes: THREE.Mesh[] = [];
    const orbitGeometries: THREE.RingGeometry[] = [];

    // Map skills data to planet orbits
    SKILLS.forEach((skill, index) => {
      const color = planetColors[index % planetColors.length];
      
      // Highly aesthetic procedural materials (emissive, metallic, wireframe combination)
      const planetMat = new THREE.MeshStandardMaterial({
        color: color,
        metalness: 0.9,
        roughness: 0.1,
        emissive: color,
        emissiveIntensity: 0.35,
      });

      const mesh = new THREE.Mesh(planetGeo, planetMat);
      
      // Distribute planets spiraling out on the horizontal plane
      const radius = 1.8 + index * 0.45;
      const angle = (index * (Math.PI * 2)) / 5 + (index * 0.1);
      
      mesh.position.x = Math.cos(angle) * radius;
      mesh.position.y = (Math.random() - 0.5) * 1.2; // slight scatter height
      mesh.position.z = Math.sin(angle) * radius;

      // Add a thin orbits line
      const orbitGeo = new THREE.RingGeometry(radius, radius + 0.01, 64);
      orbitGeometries.push(orbitGeo);
      const orbitLineMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.035,
        side: THREE.DoubleSide,
      });
      const orbitMesh = new THREE.Mesh(orbitGeo, orbitLineMat);
      orbitMesh.rotation.x = Math.PI / 2;
      scene.add(orbitMesh);

      // Add small child glowing core wireframe
      const wireGeo = new THREE.SphereGeometry(0.38, 8, 8);
      const wireMat = new THREE.MeshBasicMaterial({
        color: color,
        wireframe: true,
        transparent: true,
        opacity: 0.4,
      });
      const wireMesh = new THREE.Mesh(wireGeo, wireMat);
      mesh.add(wireMesh);

      // Store skill metadata
      mesh.userData = {
        skillName: skill.name,
        baseScale: 1.0,
        targetScale: 1.0,
        orbitRadius: radius,
        orbitAngle: angle,
        orbitSpeed: 0.15 + (1 / radius) * 0.1, // further planets orbit slower
        hovered: false,
      };

      planetsGroup.add(mesh);
      planetMeshes.push(mesh);
    });

    // 6. Interactive Raycasting & Mouse Navigation
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let hoveredMesh: THREE.Mesh | null = null;

    // Track cursor coordinates
    const handleMouseMove = (event: MouseEvent) => {
      // Get bounding box of container
      const rect = container.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    // Handle clicks to select skills
    const handleClick = () => {
      if (hoveredMesh) {
        const skillName = hoveredMesh.userData.skillName;
        callbackRef.current(skillName);
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('click', handleClick);

    // 7. Background Starfield
    const starCount = 300;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i++) {
      starPos[i] = (Math.random() - 0.5) * 15;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
    });
    const starfield = new THREE.Points(starGeo, starMat);
    scene.add(starfield);

    // 8. Animation & Render Loop
    let animationId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // Rotate galaxy core & rings
      galaxyCore.rotation.y = elapsed * 0.3;
      coreRing.rotation.z = -elapsed * 0.1;

      // Rotate starfield
      starfield.rotation.y = elapsed * 0.02;

      // Orbit planets
      planetMeshes.forEach((mesh) => {
        const ud = mesh.userData;
        // Increment orbit angle over time
        ud.orbitAngle += ud.orbitSpeed * 0.016; // Multiply by delta approximate

        // Update positions
        mesh.position.x = Math.cos(ud.orbitAngle) * ud.orbitRadius;
        mesh.position.z = Math.sin(ud.orbitAngle) * ud.orbitRadius;

        // Spin each planet on its own axis
        mesh.rotation.y += 0.01;

        // Smoothly lerp scale changes
        const targetS = ud.hovered ? 1.6 : 1.0;
        ud.targetScale = THREE.MathUtils.lerp(ud.targetScale, targetS, 0.15);
        mesh.scale.set(ud.targetScale, ud.targetScale, ud.targetScale);
      });

      // Raycast Intersections
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(planetsGroup.children);

      if (intersects.length > 0) {
        const intersected = intersects[0].object as THREE.Mesh;
        
        if (hoveredMesh !== intersected) {
          // Reset previous hover state
          if (hoveredMesh) {
            hoveredMesh.userData.hovered = false;
          }
          // Set new hover state
          hoveredMesh = intersected;
          hoveredMesh.userData.hovered = true;
          container.style.cursor = 'pointer';
        }
      } else {
        if (hoveredMesh) {
          hoveredMesh.userData.hovered = false;
          hoveredMesh = null;
          container.style.cursor = 'default';
        }
      }

      // Camera floating movement
      camera.position.x = Math.sin(elapsed * 0.15) * 1.5;
      camera.position.z = 11 + Math.cos(elapsed * 0.1) * 1.0;
      camera.lookAt(0, 0, -1);

      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };

    animate();

    // 9. Resize Observer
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
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('click', handleClick);
      resizeObserver.disconnect();

      // Memory Cleanup
      coreGeo.dispose();
      ringGeo.dispose();
      planetGeo.dispose();
      orbitGeometries.forEach((g) => g.dispose());
      starGeo.dispose();

      coreMat.dispose();
      ringMat.dispose();
      starMat.dispose();

      planetMeshes.forEach((mesh) => {
        mesh.geometry.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => m.dispose());
        } else {
          mesh.material.dispose();
        }
        
        // Children (wireframe mesh)
        mesh.children.forEach((child) => {
          if (child instanceof THREE.Mesh) {
            child.geometry.dispose();
            child.material.dispose();
          }
        });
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
      className="w-full h-full min-h-[400px] md:min-h-[500px] bg-slate-950/20 rounded-2xl relative select-none cursor-default"
      aria-label="Interactive 3D skills galaxy"
    />
  );
}
