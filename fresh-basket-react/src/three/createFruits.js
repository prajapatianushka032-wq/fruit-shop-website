import * as THREE from 'three';

// ================= PROCEDURAL CANVAS TEXTURES =================
function createCanvasTexture(size, drawFn) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createBumpTexture(size, drawFn) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// Helper: Sculpted leaf with central curve
function createLeaf(color = 0x2ea054, length = 0.55, width = 0.24) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.quadraticCurveTo(width, length * 0.45, 0, length);
  shape.quadraticCurveTo(-width, length * 0.45, 0, 0);

  const geo = new THREE.ShapeGeometry(shape, 10);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    // Gentle arch along length and V-fold across width
    const arch = Math.sin((y / length) * Math.PI) * 0.08;
    const fold = Math.abs(x) * 0.18;
    pos.setZ(i, arch - fold);
  }
  geo.computeVertexNormals();

  const mat = new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.45,
    metalness: 0.0,
    clearcoat: 0.25,
    clearcoatRoughness: 0.4,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

// Helper: Curved stem
function createStem(height = 0.36, radius = 0.032, color = 0x5b3b1e) {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.03, height * 0.45, 0.02),
    new THREE.Vector3(0.11, height, 0.05),
  ]);
  const geo = new THREE.TubeGeometry(curve, 12, radius, 8, false);
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.85,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  return mesh;
}

// ================= 1. APPLE =================
export function createApple() {
  const group = new THREE.Group();
  group.name = 'apple';

  const appleTex = createCanvasTexture(256, (ctx, s) => {
    const grad = ctx.createLinearGradient(0, 0, 0, s);
    grad.addColorStop(0, '#c81d25');
    grad.addColorStop(0.55, '#e63946');
    grad.addColorStop(0.88, '#f07167');
    grad.addColorStop(1, '#a7c957');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);

    // Subtle organic speckles
    for (let i = 0; i < 180; i++) {
      ctx.fillStyle =
        i % 3 === 0 ? 'rgba(255, 240, 190, 0.32)' : 'rgba(120, 10, 18, 0.16)';
      ctx.beginPath();
      ctx.arc(Math.random() * s, Math.random() * s, Math.random() * 2.2 + 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  const pts = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    const angle = t * Math.PI;
    let r = Math.sin(angle) * 0.64;
    let y = -Math.cos(angle) * 0.56;
    // Top & bottom dimples + slightly wider shoulders
    if (t > 0.72) {
      y -= (t - 0.72) * 0.42;
      r *= 0.96;
    } else if (t < 0.22) {
      y += (0.22 - t) * 0.35;
    } else if (t > 0.45 && t <= 0.72) {
      r *= 1.07;
    }
    pts.push(new THREE.Vector2(Math.max(0.01, r), y));
  }

  const bodyGeo = new THREE.LatheGeometry(pts, 32);
  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: appleTex,
    roughness: 0.24,
    metalness: 0.02,
    clearcoat: 0.8,
    clearcoatRoughness: 0.18,
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const stem = createStem(0.38, 0.032, 0x5c3a21);
  stem.position.set(0, 0.38, 0);
  group.add(stem);

  const leaf = createLeaf(0x2d9f4e, 0.56, 0.24);
  leaf.position.set(0.04, 0.52, 0.02);
  leaf.rotation.set(0.3, 0.4, -1.05);
  group.add(leaf);

  group.userData.leaves = [leaf];
  return group;
}

// ================= 2. ORANGE =================
export function createOrange() {
  const group = new THREE.Group();
  group.name = 'orange';

  const orangeTex = createCanvasTexture(256, (ctx, s) => {
    const grad = ctx.createRadialGradient(s * 0.35, s * 0.35, 10, s * 0.5, s * 0.5, s * 0.7);
    grad.addColorStop(0, '#ffa93a');
    grad.addColorStop(0.65, '#f5821f');
    grad.addColorStop(1, '#d95f02');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);

    for (let i = 0; i < 650; i++) {
      ctx.fillStyle = 'rgba(180, 65, 0, 0.22)';
      ctx.beginPath();
      ctx.arc(Math.random() * s, Math.random() * s, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  const bumpTex = createBumpTexture(256, (ctx, s) => {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#5c5c5c' : '#9c9c9c';
      ctx.beginPath();
      ctx.arc(Math.random() * s, Math.random() * s, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  const bodyGeo = new THREE.SphereGeometry(0.62, 32, 24);
  bodyGeo.scale(1.03, 0.95, 1.03);
  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: orangeTex,
    bumpMap: bumpTex,
    bumpScale: 0.018,
    roughness: 0.42,
    metalness: 0.02,
    clearcoat: 0.35,
    clearcoatRoughness: 0.35,
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Small calyx button
  const calyx = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.04, 0.06, 6),
    new THREE.MeshStandardMaterial({ color: 0x3b7a38, roughness: 0.7 })
  );
  calyx.position.y = 0.58;
  group.add(calyx);

  const leaf = createLeaf(0x1f8a4c, 0.48, 0.21);
  leaf.position.set(0.03, 0.6, 0.02);
  leaf.rotation.set(0.45, -0.3, -1.15);
  group.add(leaf);

  group.userData.leaves = [leaf];
  return group;
}

// ================= 3. STRAWBERRY =================
export function createStrawberry() {
  const group = new THREE.Group();
  group.name = 'strawberry';

  const berryTex = createCanvasTexture(256, (ctx, s) => {
    const grad = ctx.createLinearGradient(0, 0, 0, s);
    grad.addColorStop(0, '#c9182b');
    grad.addColorStop(0.6, '#e52b3b');
    grad.addColorStop(1, '#ff5d6c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);

    // Golden seeds arranged loosely in rows
    for (let y = 18; y < s - 12; y += 22) {
      const offset = (y / 22) % 2 === 0 ? 0 : 11;
      for (let x = offset; x < s; x += 22) {
        ctx.fillStyle = '#ffe082';
        ctx.beginPath();
        ctx.ellipse(x + 4, y, 2.2, 3.6, 0.15, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });

  const pts = [
    new THREE.Vector2(0.01, -0.62),
    new THREE.Vector2(0.18, -0.52),
    new THREE.Vector2(0.36, -0.24),
    new THREE.Vector2(0.48, 0.08),
    new THREE.Vector2(0.49, 0.28),
    new THREE.Vector2(0.38, 0.44),
    new THREE.Vector2(0.14, 0.5),
    new THREE.Vector2(0.01, 0.5),
  ];
  const bodyGeo = new THREE.LatheGeometry(pts, 28);
  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: berryTex,
    roughness: 0.32,
    clearcoat: 0.55,
    clearcoatRoughness: 0.25,
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Leafy crown sepals
  const leaves = [];
  for (let i = 0; i < 6; i++) {
    const sepal = createLeaf(0x2ea054, 0.34, 0.13);
    sepal.position.set(0, 0.49, 0);
    const angle = (i / 6) * Math.PI * 2;
    sepal.rotation.set(1.25, 0, 0);
    const holder = new THREE.Group();
    holder.rotation.y = angle;
    holder.add(sepal);
    group.add(holder);
    leaves.push(sepal);
  }

  const stem = createStem(0.24, 0.025, 0x2d7a3e);
  stem.position.y = 0.48;
  group.add(stem);

  group.scale.setScalar(1.08);
  group.userData.leaves = leaves;
  return group;
}

// ================= 4. MANGO =================
export function createMango() {
  const group = new THREE.Group();
  group.name = 'mango';

  const mangoTex = createCanvasTexture(256, (ctx, s) => {
    const grad = ctx.createLinearGradient(0, 0, s, s);
    grad.addColorStop(0, '#ff4d2e');
    grad.addColorStop(0.38, '#ff9f1c');
    grad.addColorStop(0.72, '#ffd13b');
    grad.addColorStop(1, '#9cd13b');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);

    for (let i = 0; i < 120; i++) {
      ctx.fillStyle = 'rgba(255, 255, 230, 0.14)';
      ctx.beginPath();
      ctx.arc(Math.random() * s, Math.random() * s, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  const geo = new THREE.SphereGeometry(0.56, 32, 24);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    // Elongate & give signature mango curve
    y *= 1.28;
    x *= 0.88;
    x += Math.sin(y * 1.4) * 0.12;
    if (y < 0) {
      x *= 0.9;
      z *= 0.9;
    }
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();

  const mat = new THREE.MeshPhysicalMaterial({
    map: mangoTex,
    roughness: 0.28,
    metalness: 0.02,
    clearcoat: 0.65,
    clearcoatRoughness: 0.22,
  });
  const body = new THREE.Mesh(geo, mat);
  body.castShadow = true;
  body.receiveShadow = true;
  body.rotation.z = -0.35;
  group.add(body);

  const stem = createStem(0.28, 0.028, 0x5c3e21);
  stem.position.set(0.22, 0.62, 0);
  group.add(stem);

  const leaf = createLeaf(0x228b3b, 0.62, 0.19);
  leaf.position.set(0.22, 0.68, 0);
  leaf.rotation.set(0.2, 0.3, -1.2);
  group.add(leaf);

  group.userData.leaves = [leaf];
  return group;
}

// ================= 5. GRAPES =================
export function createGrapes() {
  const group = new THREE.Group();
  group.name = 'grapes';

  const grapeMat = new THREE.MeshPhysicalMaterial({
    color: 0x5f2c82,
    roughness: 0.25,
    metalness: 0.05,
    clearcoat: 0.85,
    clearcoatRoughness: 0.18,
    emissive: 0x1d092b,
    emissiveIntensity: 0.22,
  });

  const grapeGeo = new THREE.SphereGeometry(0.19, 18, 14);
  const layers = [
    { y: 0.36, count: 5, radius: 0.32 },
    { y: 0.14, count: 5, radius: 0.28 },
    { y: -0.08, count: 4, radius: 0.22 },
    { y: -0.3, count: 3, radius: 0.16 },
    { y: -0.5, count: 1, radius: 0.0 },
  ];

  layers.forEach((layer, li) => {
    for (let i = 0; i < layer.count; i++) {
      const a = (i / layer.count) * Math.PI * 2 + li * 0.55;
      const g = new THREE.Mesh(grapeGeo, grapeMat);
      g.position.set(
        Math.cos(a) * layer.radius,
        layer.y + (Math.random() - 0.5) * 0.04,
        Math.sin(a) * layer.radius
      );
      g.castShadow = true;
      g.receiveShadow = true;
      group.add(g);
    }
  });

  // Add a few center filler grapes for lush volume
  [0.24, 0.02].forEach((y) => {
    const g = new THREE.Mesh(grapeGeo, grapeMat);
    g.position.set(0, y, 0);
    group.add(g);
  });

  const stem = createStem(0.42, 0.03, 0x5e4120);
  stem.position.set(0, 0.45, 0);
  group.add(stem);

  const leaf = createLeaf(0x3ba55d, 0.52, 0.28);
  leaf.position.set(0.05, 0.58, 0);
  leaf.rotation.set(0.35, 0.2, -0.95);
  group.add(leaf);

  group.userData.leaves = [leaf];
  return group;
}

// ================= 6. KIWI (SLICED FRESH HALF) =================
export function createKiwi() {
  const group = new THREE.Group();
  group.name = 'kiwi';

  const fleshTex = createCanvasTexture(256, (ctx, s) => {
    const c = s / 2;
    const grad = ctx.createRadialGradient(c, c, 8, c, c, c);
    grad.addColorStop(0, '#f4f7d7');
    grad.addColorStop(0.24, '#e6f2b3');
    grad.addColorStop(0.34, '#86c837');
    grad.addColorStop(0.84, '#5fa827');
    grad.addColorStop(1, '#7c5636');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);

    // Subtle radial fibers
    ctx.strokeStyle = 'rgba(235, 250, 190, 0.35)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(c + Math.cos(a) * 28, c + Math.sin(a) * 28);
      ctx.lineTo(c + Math.cos(a) * 112, c + Math.sin(a) * 112);
      ctx.stroke();
    }

    // Ring of tiny black kiwi seeds
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const sx = c + Math.cos(a) * 52;
      const sy = c + Math.sin(a) * 52;
      ctx.fillStyle = '#1d1e18';
      ctx.beginPath();
      ctx.ellipse(sx, sy, 2.5, 4.4, a + Math.PI / 2, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  const skinMat = new THREE.MeshStandardMaterial({
    color: 0x8b6239,
    roughness: 0.92,
    metalness: 0.0,
  });

  const fleshMat = new THREE.MeshPhysicalMaterial({
    map: fleshTex,
    roughness: 0.25,
    clearcoat: 0.65,
    clearcoatRoughness: 0.2,
  });

  // Slice disc
  const sliceGeo = new THREE.CylinderGeometry(0.56, 0.56, 0.16, 36);
  const slice = new THREE.Mesh(sliceGeo, [skinMat, fleshMat, fleshMat]);
  slice.rotation.x = Math.PI / 2;
  slice.castShadow = true;
  slice.receiveShadow = true;
  group.add(slice);

  group.userData.leaves = [];
  return group;
}

// Create all 6 showcase fruits with convenient metadata
export function createFruitEnsemble() {
  return [
    createApple(),
    createOrange(),
    createStrawberry(),
    createMango(),
    createGrapes(),
    createKiwi(),
  ];
}

// Dispose helper to prevent WebGL memory leaks
export function disposeScene(scene) {
  scene.traverse((obj) => {
    if (obj.geometry) obj.geometry.dispose();
    if (obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (m.map) m.map.dispose();
        if (m.bumpMap) m.bumpMap.dispose();
        m.dispose();
      });
    }
  });
}
