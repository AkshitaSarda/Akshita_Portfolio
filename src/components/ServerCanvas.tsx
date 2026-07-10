import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ServerCanvasProps {
  scrollProgress: number; // 0 to 1 mapped to experience section scroll
}

export default function ServerCanvas({ scrollProgress }: ServerCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(scrollProgress);

  // Sync scroll ref immediately
  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight || 500;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050816, 0.025);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 1.8, 8);
    camera.lookAt(0, 0, 0);

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3. Lights
    const ambient = new THREE.AmbientLight(0x0b0f1d, 1.5);
    scene.add(ambient);

    const spotlight = new THREE.SpotLight(0x00f0ff, 5, 12, Math.PI / 4, 0.5, 1);
    spotlight.position.set(0, 5, 2);
    scene.add(spotlight);

    // 4. Server Rack Geometries & Materials
    const leftRackGroup = new THREE.Group();
    const rightRackGroup = new THREE.Group();
    scene.add(leftRackGroup);
    scene.add(rightRackGroup);

    const rackFrameGeo = new THREE.BoxGeometry(1.2, 3.2, 0.9);
    const rackFrameMat = new THREE.MeshStandardMaterial({
      color: 0x111622,
      roughness: 0.25,
      metalness: 0.85,
    });

    const createRackMesh = (group: THREE.Group, isLeft: boolean) => {
      // Main structure
      const rack = new THREE.Mesh(rackFrameGeo, rackFrameMat);
      group.add(rack);

      // Add server shelves inside (horizontal glowing rows)
      const shelfGeo = new THREE.BoxGeometry(1.12, 0.15, 0.85);
      const shelfMat = new THREE.MeshStandardMaterial({
        color: 0x070b13,
        roughness: 0.5,
      });

      const ledGeo = new THREE.SphereGeometry(0.04, 8, 8);
      const ledColors = [0x00ffd1, 0x00f0ff, 0xbd00ff, 0x39ff14]; // Cyber colors

      // 6 Server blade inserts
      for (let s = 0; s < 6; s++) {
        const shelfY = -1.2 + s * 0.48;
        const shelf = new THREE.Mesh(shelfGeo, shelfMat);
        shelf.position.y = shelfY;
        shelf.position.z = 0.02;
        rack.add(shelf);

        // Blinking LEDs on each shelf
        const ledGroup = new THREE.Group();
        ledGroup.position.set(0, shelfY, 0.44);

        for (let l = 0; l < 4; l++) {
          const color = ledColors[Math.floor(Math.random() * ledColors.length)];
          const ledMat = new THREE.MeshBasicMaterial({
            color: color,
            toneMapped: false,
          });
          const led = new THREE.Mesh(ledGeo, ledMat);
          led.position.x = -0.4 + l * 0.26;
          // Custom tag to animate blink in loop
          led.userData = {
            blinkSpeed: 1 + Math.random() * 3,
            baseIntensity: 0.3 + Math.random() * 0.7,
            colorCode: color,
          };
          ledGroup.add(led);
        }
        rack.add(ledGroup);
      }
    };

    createRackMesh(leftRackGroup, true);
    createRackMesh(rightRackGroup, false);

    // Set initial positions
    leftRackGroup.position.set(-1.4, 0, 0);
    rightRackGroup.position.set(1.4, 0, 0);

    // 5. Database Cylinders (Center elements)
    const dbGroup = new THREE.Group();
    scene.add(dbGroup);

    const dbCylinderGeo = new THREE.CylinderGeometry(0.6, 0.6, 0.4, 16);
    const dbMetalMat = new THREE.MeshStandardMaterial({
      color: 0x1d2436,
      metalness: 0.9,
      roughness: 0.1,
    });
    const dbRingMat = new THREE.MeshStandardMaterial({
      color: 0x00ffd1,
      emissive: 0x00ffd1,
      emissiveIntensity: 1.2,
      wireframe: true,
    });

    const cylinders: THREE.Mesh[] = [];

    for (let c = 0; c < 3; c++) {
      const dbCylinder = new THREE.Mesh(dbCylinderGeo, dbMetalMat);
      dbCylinder.position.y = -0.8 + c * 0.8;
      
      // Central glowing ledger band
      const ringGeo = new THREE.CylinderGeometry(0.61, 0.61, 0.08, 16);
      const ring = new THREE.Mesh(ringGeo, dbRingMat);
      ring.position.y = 0;
      dbCylinder.add(ring);
      
      dbGroup.add(dbCylinder);
      cylinders.push(dbCylinder);
    }
    dbGroup.position.set(0, 0.2, -1.0);

    // 6. Network Cables (Pulsing Lines connecting databases to racks)
    const cableCurves: THREE.CatmullRomCurve3[] = [];
    const cableMeshes: THREE.Line[] = [];

    const createCable = (start: THREE.Vector3, end: THREE.Vector3) => {
      const mid1 = new THREE.Vector3(start.x * 0.5, start.y + 0.5, (start.z + end.z) * 0.5);
      const mid2 = new THREE.Vector3(end.x * 0.5, end.y - 0.5, (start.z + end.z) * 0.5);
      const curve = new THREE.CatmullRomCurve3([start, mid1, mid2, end]);
      
      const points = curve.getPoints(24);
      const cableGeo = new THREE.BufferGeometry().setFromPoints(points);
      const cableMat = new THREE.LineBasicMaterial({
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.6,
      });
      const cable = new THREE.Line(cableGeo, cableMat);
      scene.add(cable);
      cableCurves.push(curve);
      cableMeshes.push(cable);
    };

    // Connections between server racks and db cylinders
    createCable(new THREE.Vector3(-1.4, -0.5, 0), new THREE.Vector3(0, -0.8, -1.0));
    createCable(new THREE.Vector3(1.4, 0.5, 0), new THREE.Vector3(0, 0, -1.0));
    createCable(new THREE.Vector3(-1.4, 0.8, 0), new THREE.Vector3(0, 0.8, -1.0));

    // 7. Background grid floor (Data center floor grid)
    const floorGeo = new THREE.PlaneGeometry(20, 20, 20, 20);
    const floorMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.04,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.9;
    scene.add(floor);

    // 8. Animation & Render loop
    let animationId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const scroll = scrollRef.current;

      // 1. Move server racks apart on scroll progress
      // Initial X is 1.4, moves outward to 3.8 based on scrollProgress
      const rackOffsetX = 1.4 + scroll * 2.2;
      leftRackGroup.position.x = -rackOffsetX;
      rightRackGroup.position.x = rackOffsetX;

      // Symmetrically tilt racks slightly as they separate for cinematic motion
      leftRackGroup.rotation.y = scroll * 0.15;
      rightRackGroup.rotation.y = -scroll * 0.15;

      // 2. Rotate databases in opposite directions
      cylinders.forEach((cyl, idx) => {
        cyl.rotation.y = elapsed * (0.3 + idx * 0.15);
        // Slight bobbing
        cyl.position.y = (-0.8 + idx * 0.8) + Math.sin(elapsed * 2 + idx) * 0.04;
      });

      // 3. Blink LEDs
      leftRackGroup.traverse((child) => {
        if (child instanceof THREE.Mesh && child.userData.blinkSpeed) {
          const ud = child.userData;
          const pulse = (Math.sin(elapsed * ud.blinkSpeed) + 1.0) * 0.5; // 0 to 1
          const mat = child.material as THREE.MeshBasicMaterial;
          mat.color.setHex(pulse > 0.35 ? ud.colorCode : 0x030303);
        }
      });
      rightRackGroup.traverse((child) => {
        if (child instanceof THREE.Mesh && child.userData.blinkSpeed) {
          const ud = child.userData;
          const pulse = (Math.sin(elapsed * ud.blinkSpeed + 1.5) + 1.0) * 0.5;
          const mat = child.material as THREE.MeshBasicMaterial;
          mat.color.setHex(pulse > 0.35 ? ud.colorCode : 0x030303);
        }
      });

      // 4. Update Cable cables slightly (wobble)
      cableMeshes.forEach((cable, idx) => {
        // Fade in and out opacity based on time
        const mat = cable.material as THREE.LineBasicMaterial;
        mat.opacity = 0.4 + Math.sin(elapsed * 3 + idx) * 0.2;
      });

      // Camera orbital float
      camera.position.x = Math.sin(elapsed * 0.25) * 0.4;
      camera.lookAt(0, 0.2, -0.5);

      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };

    animate();

    // 9. Resize support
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

      // Memory release
      rackFrameGeo.dispose();
      dbCylinderGeo.dispose();
      floorGeo.dispose();
      rackFrameMat.dispose();
      dbMetalMat.dispose();
      dbRingMat.dispose();
      floorMat.dispose();

      leftRackGroup.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose();
          if (Array.isArray(child.material)) {
            child.material.forEach((m) => m.dispose());
          } else {
            child.material.dispose();
          }
        }
      });

      rightRackGroup.traverse((child) => {
        if (child instanceof THREE.Mesh) {
          child.geometry.dispose();
          if (Array.isArray(child.material)) {
            child.material.forEach((m) => m.dispose());
          } else {
            child.material.dispose();
          }
        }
      });

      cylinders.forEach((cyl) => {
        cyl.geometry.dispose();
        if (Array.isArray(cyl.material)) {
          cyl.material.forEach((m) => m.dispose());
        } else {
          cyl.material.dispose();
        }
      });

      cableMeshes.forEach((cable) => {
        cable.geometry.dispose();
        if (Array.isArray(cable.material)) {
          cable.material.forEach((m) => m.dispose());
        } else {
          cable.material.dispose();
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
      className="w-full h-full min-h-[450px] md:min-h-[550px] relative pointer-events-none select-none z-0"
      aria-hidden="true"
    />
  );
}
