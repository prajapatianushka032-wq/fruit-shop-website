import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { createFruitEnsemble, disposeScene } from '../three/createFruits.js';
import { HERO_IMAGE } from '../data/fruits.js';

function canUseWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export default function Hero3DCanvas() {
  const hostRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTinyMobile = window.innerWidth < 520;

    if (prefersReduced || isTinyMobile || !canUseWebGL() || !hostRef.current) {
      setFallback(true);
      return;
    }

    const host = hostRef.current;
    const width = host.clientWidth || 520;
    const height = host.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 7.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.appendChild(renderer.domElement);

    // Lighting tailored for cream/emerald daylight hero
    const hemi = new THREE.HemisphereLight(0xffffff, 0x166534, 1.25);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff5db, 2.2);
    key.position.set(5, 7, 6);
    key.castShadow = true;
    scene.add(key);

    const rim = new THREE.DirectionalLight(0x84cc16, 1.4);
    rim.position.set(-5, 3, -4);
    scene.add(rim);

    const fill = new THREE.PointLight(0xfde68a, 1.0, 16);
    fill.position.set(0, -3, 4);
    scene.add(fill);

    const group = new THREE.Group();
    scene.add(group);

    // Soft glass-like emerald pedestal ring
    const ringGeo = new THREE.TorusGeometry(2.05, 0.045, 20, 96);
    const ringMat = new THREE.MeshPhysicalMaterial({
      color: 0x22c55e,
      emissive: 0x14532d,
      emissiveIntensity: 0.35,
      roughness: 0.2,
      clearcoat: 1,
      transparent: true,
      opacity: 0.5,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.42;
    ring.position.y = -0.35;
    group.add(ring);

    // 6 procedural 3D fruits in an organic layered showcase
    const fruits = createFruitEnsemble();
    const layout = [
      { pos: [0.05, 0.15, 0.6], scale: 1.02 },    // Apple (hero center)
      { pos: [-1.75, 0.75, -0.35], scale: 0.85 }, // Orange
      { pos: [1.75, 0.82, -0.25], scale: 0.9 },   // Strawberry
      { pos: [-1.45, -1.05, 0.15], scale: 0.82 }, // Mango
      { pos: [1.52, -0.95, 0.25], scale: 0.88 },  // Grapes
      { pos: [0.0, 1.72, -0.65], scale: 0.82 },   // Kiwi
    ];

    fruits.forEach((fruit, i) => {
      const cfg = layout[i];
      fruit.position.set(...cfg.pos);
      fruit.scale.setScalar(cfg.scale);
      fruit.userData.baseY = cfg.pos[1];
      fruit.userData.phase = i * 1.05;
      group.add(fruit);
    });

    // Subtle mouse parallax
    const pointer = { x: 0, y: 0 };
    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove);

    const onResize = () => {
      if (!host) return;
      const w = host.clientWidth || 520;
      const h = host.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      fruits.forEach((fruit) => {
        const p = fruit.userData.phase;
        fruit.position.y = fruit.userData.baseY + Math.sin(t * 1.3 + p) * 0.16;
        fruit.rotation.y += 0.0065;
        fruit.rotation.z = Math.sin(t * 0.9 + p) * 0.08;
        if (fruit.userData.leaves) {
          fruit.userData.leaves.forEach((leaf, li) => {
            leaf.rotation.x += Math.sin(t * 2.1 + p + li) * 0.002;
          });
        }
      });

      ring.rotation.z = t * 0.18;
      group.rotation.y += (pointer.x * 0.35 - group.rotation.y) * 0.05;
      group.rotation.x += (pointer.y * 0.2 - group.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      disposeScene(scene);
      renderer.dispose();
      renderer.domElement?.remove();
    };
  }, []);

  if (fallback) {
    return (
      <div className="hero-image-card hero-3d-fallback">
        <img
          src={HERO_IMAGE}
          alt="Fresh colorful assortment of apples, mangoes, oranges, strawberries, and grapes"
          className="hero-img"
        />
      </div>
    );
  }

  return <div className="hero-3d-host" ref={hostRef} aria-label="Interactive 3D fruit arrangement" />;
}
