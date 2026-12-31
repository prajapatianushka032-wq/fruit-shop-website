import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { createFruitEnsemble, disposeScene } from '../three/createFruits.js';

function isWebGLAvailable() {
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

export default function CinematicIntro({ onComplete }) {
  const overlayRef = useRef(null);
  const canvasHostRef = useRef(null);
  const brandRef = useRef(null);
  const taglineRef = useRef(null);
  const ringRef = useRef(null);
  const progressRef = useRef(null);
  const tlRef = useRef(null);
  const finishedRef = useRef(false);

  const [useFallback, setUseFallback] = useState(false);

  function finishIntro() {
    if (finishedRef.current) return;
    finishedRef.current = true;

    if (tlRef.current) tlRef.current.kill();

    gsap.to(overlayRef.current, {
      opacity: 0,
      scale: 1.06,
      duration: 0.75,
      ease: 'power3.inOut',
      onComplete: () => {
        onComplete?.();
      },
    });
  }

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onComplete?.();
      return;
    }

    const isLowPowerMobile = window.innerWidth < 640;
    const canWebGL = isWebGLAvailable();

    if (!canWebGL || isLowPowerMobile) {
      setUseFallback(true);
    }

    // ---------- THREE.JS SCENE ----------
    let renderer;
    let scene;
    let rafId;
    let cleanupResize;
    let cleanupMouse;

    if (canWebGL && !isLowPowerMobile && canvasHostRef.current) {
      const host = canvasHostRef.current;
      const width = host.clientWidth || window.innerWidth;
      const height = host.clientHeight || window.innerHeight;

      scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.2, 8.2);

      renderer = new THREE.WebGLRenderer({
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

      // Studio lighting: warm cream key, lime rim, emerald fill
      const hemiLight = new THREE.HemisphereLight(0xfffbe6, 0x0b3d24, 1.1);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xfff3d1, 2.3);
      keyLight.position.set(5, 6, 6);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xa3e635, 1.6);
      rimLight.position.set(-6, 3, -4);
      scene.add(rimLight);

      const fillLight = new THREE.PointLight(0x34d399, 1.4, 20);
      fillLight.position.set(0, -3.5, 4);
      scene.add(fillLight);

      // Center ensemble group
      const ensembleGroup = new THREE.Group();
      scene.add(ensembleGroup);

      // Subtle glowing lime halo torus behind the logo
      const haloGeo = new THREE.TorusGeometry(2.35, 0.028, 16, 80);
      const haloMat = new THREE.MeshStandardMaterial({
        color: 0xa3e635,
        emissive: 0x65a30d,
        emissiveIntensity: 0.75,
        roughness: 0.25,
        transparent: true,
        opacity: 0,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.z = -0.35;
      ensembleGroup.add(halo);

      // Create the 6 procedural 3D fruits
      const fruits = createFruitEnsemble();
      const logoRadius = 2.35;

      fruits.forEach((fruit, i) => {
        const angle = (i / fruits.length) * Math.PI * 2 - Math.PI / 2;
        const startX = Math.cos(angle) * 5.8;
        const startY = Math.sin(angle) * 4.2 + (i % 2 === 0 ? 0.5 : -0.5);
        const startZ = (i % 2 === 0 ? -1.8 : 1.6);

        const targetX = Math.cos(angle) * logoRadius;
        const targetY = Math.sin(angle) * logoRadius;

        fruit.position.set(startX, startY, startZ);
        fruit.scale.setScalar(0.01);
        fruit.rotation.set(Math.random() * 0.6, Math.random() * Math.PI, Math.random() * 0.3);

        fruit.userData.targetPos = { x: targetX, y: targetY, z: 0 };
        fruit.userData.phase = i * 1.1;
        ensembleGroup.add(fruit);
      });

      // Ambient sparkle particles
      const particleCount = 65;
      const pPositions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        pPositions[i * 3] = (Math.random() - 0.5) * 14;
        pPositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
        pPositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0xd9f99d,
        size: 0.08,
        transparent: true,
        opacity: 0.6,
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      // Smooth mouse parallax
      const mouse = { x: 0, y: 0 };
      const handleMouseMove = (e) => {
        mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener('mousemove', handleMouseMove);
      cleanupMouse = () => window.removeEventListener('mousemove', handleMouseMove);

      // Resize handler
      const handleResize = () => {
        if (!host) return;
        const w = host.clientWidth || window.innerWidth;
        const h = host.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);
      cleanupResize = () => window.removeEventListener('resize', handleResize);

      // GSAP animation for fruits converging into the circular logo wreath
      const tl = gsap.timeline({
        onComplete: () => {
          finishIntro();
        },
      });
      tlRef.current = tl;

      fruits.forEach((fruit, i) => {
        tl.to(
          fruit.scale,
          { x: 0.72, y: 0.72, z: 0.72, duration: 0.9, ease: 'back.out(1.6)' },
          0.1 + i * 0.08
        );
        tl.to(
          fruit.position,
          {
            x: fruit.userData.targetPos.x,
            y: fruit.userData.targetPos.y,
            z: fruit.userData.targetPos.z,
            duration: 1.5,
            ease: 'power3.inOut',
          },
          0.25 + i * 0.08
        );
      });

      tl.to(haloMat, { opacity: 0.85, duration: 0.9, ease: 'power2.out' }, 1.0);
      tl.fromTo(
        ringRef.current,
        { scale: 0.7, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.9, ease: 'back.out(1.4)' },
        1.15
      );
      tl.fromTo(
        brandRef.current,
        { y: 26, opacity: 0, letterSpacing: '0.18em' },
        { y: 0, opacity: 1, letterSpacing: '0.02em', duration: 0.95, ease: 'power3.out' },
        1.45
      );
      tl.fromTo(
        taglineRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, ease: 'power2.out' },
        1.85
      );
      tl.fromTo(
        progressRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 3.4, ease: 'none' },
        0
      );
      // Brief luxury hold before transitioning out
      tl.to({}, { duration: 0.85 });

      // Continuous render loop for floating, rotating, leaf sway & parallax
      const clock = new THREE.Clock();
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        fruits.forEach((fruit) => {
          const phase = fruit.userData.phase;
          fruit.rotation.y += 0.008;
          fruit.rotation.z = Math.sin(t * 1.4 + phase) * 0.1;
          if (fruit.userData.leaves) {
            fruit.userData.leaves.forEach((leaf, li) => {
              leaf.rotation.x += Math.sin(t * 2.2 + phase + li) * 0.0022;
            });
          }
        });

        ensembleGroup.rotation.y += (mouse.x * 0.25 - ensembleGroup.rotation.y) * 0.05;
        ensembleGroup.rotation.x += (mouse.y * 0.15 - ensembleGroup.rotation.x) * 0.05;
        halo.rotation.z = t * 0.25;
        particles.rotation.y = t * 0.05;
        particles.position.y = Math.sin(t * 0.6) * 0.2;

        renderer.render(scene, camera);
      };
      animate();
    } else {
      // Lightweight timeline for mobile / non-WebGL fallback
      const tl = gsap.timeline({ onComplete: finishIntro });
      tlRef.current = tl;

      tl.fromTo(
        ringRef.current,
        { scale: 0.65, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.6)' },
        0.15
      );
      tl.fromTo(
        brandRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
        0.55
      );
      tl.fromTo(
        taglineRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out' },
        0.9
      );
      tl.fromTo(
        progressRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 2.6, ease: 'none' },
        0
      );
      tl.to({}, { duration: 0.7 });
    }

    return () => {
      if (tlRef.current) tlRef.current.kill();
      if (rafId) cancelAnimationFrame(rafId);
      if (cleanupResize) cleanupResize();
      if (cleanupMouse) cleanupMouse();
      if (scene) disposeScene(scene);
      if (renderer) {
        renderer.dispose();
        renderer.domElement?.remove();
      }
    };
  }, []);

  return (
    <div
      className="cinematic-intro"
      ref={overlayRef}
      role="region"
      aria-label="Fresh Basket 3D Opening Animation"
    >
      <div className="intro-bg-glow intro-bg-glow-1" aria-hidden="true" />
      <div className="intro-bg-glow intro-bg-glow-2" aria-hidden="true" />

      {/* Three.js 3D Canvas Host */}
      <div className="intro-canvas-host" ref={canvasHostRef} aria-hidden="true" />

      {/* Mobile / Lightweight fallback fruit wreath */}
      {useFallback && (
        <div className="intro-fallback-wreath" aria-hidden="true">
          <span className="ifw-item ifw-1">🍎</span>
          <span className="ifw-item ifw-2">🍊</span>
          <span className="ifw-item ifw-3">🍓</span>
          <span className="ifw-item ifw-4">🥭</span>
          <span className="ifw-item ifw-5">🍇</span>
          <span className="ifw-item ifw-6">🥝</span>
        </div>
      )}

      {/* Center Logo & Brand Reveal */}
      <div className="intro-center-copy">
        <div className="intro-emblem" ref={ringRef} aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="24" cy="24" r="22" stroke="url(#introRing)" strokeWidth="2.5" />
            <path
              d="M24 12C24 12 27.5 8 32 8.8C32 13.5 28.5 16.5 24 16.5C24 14.3 24 12 24 12Z"
              fill="#BEF264"
            />
            <path
              d="M24 17C17.5 17 13 21.4 13 27.4C13 33.4 17.8 37.8 24 37.8C30.2 37.8 35 33.4 35 27.4C35 21.4 30.5 17 24 17Z"
              fill="#FAFDF7"
            />
            <path
              d="M17.5 26.8C17.5 23.6 19.8 21.3 22.8 20.8"
              stroke="#65A30D"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="introRing" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop stopColor="#BEF264" />
                <stop offset="1" stopColor="#22C55E" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <h1 className="intro-brand" ref={brandRef}>
          Fresh <span>Basket</span>
        </h1>
        <p className="intro-tagline" ref={taglineRef}>
          Freshness Delivered Every Day
        </p>
      </div>

      {/* Skip Intro Button */}
      <button type="button" className="skip-intro-btn" onClick={finishIntro}>
        Skip Intro
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </button>

      {/* Subtle Bottom Progress Line */}
      <div className="intro-progress-track" aria-hidden="true">
        <div className="intro-progress-bar" ref={progressRef} />
      </div>
    </div>
  );
}
