import * as THREE from "three";
import { getColumnBlockY, isOnRoad } from "./Terrain";
import { COLLECTIBLES } from "@/data/world";

export function buildLivingEnvironment(scene, colliders, obstacleMeshes, mats) {
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);

  // 1. Voxel Waterfall cascading down western cliff (-34, 1..5, 11)
  const waterfallGroup = new THREE.Group();
  for (let y = 1; y <= 5; y++) {
    for (let z = 10; z <= 12; z++) {
      const wf = new THREE.Mesh(boxGeo, mats.water);
      wf.position.set(-34, y, z);
      waterfallGroup.add(wf);
    }
  }
  scene.add(waterfallGroup);

  // 2. Voxel Wooden Bridges across River (at x = 0 and x = 20)
  const bridgePlanks = [];
  const bridgePosts = [];
  [0, 20].forEach((bx) => {
    for (let x = bx - 1; x <= bx + 1; x++) {
      for (let z = 7; z <= 15; z++) {
        bridgePlanks.push(x, 1, z);
      }
    }
    for (let z = 7; z <= 15; z += 2) {
      bridgePosts.push(bx - 2, 2, z, bx + 2, 2, z);
    }
    colliders.push({
      minX: bx - 1.5,
      maxX: bx + 1.5,
      minY: 0,
      maxY: 1.5,
      minZ: 6.5,
      maxZ: 15.5,
    });
  });

  // 3. Parkour Stepping Stones & Floating Voxel Island (-10, 4, -22)
  const stoneBlocks = [];
  const grassBlocks = [];
  const dirtBlocks = [];

  const parkourSteps = [
    { x: -10, y: 1, z: -12 },
    { x: -10, y: 2, z: -15 },
    { x: -10, y: 3, z: -18 },
  ];
  parkourSteps.forEach((p) => {
    stoneBlocks.push(p.x, p.y, p.z, p.x + 1, p.y, p.z);
    colliders.push({
      minX: p.x - 0.5,
      maxX: p.x + 1.5,
      minY: p.y - 0.5,
      maxY: p.y + 0.5,
      minZ: p.z - 0.5,
      maxZ: p.z + 0.5,
    });
  });

  // Floating Voxel Island
  for (let x = -12; x <= -8; x++) {
    for (let z = -24; z <= -20; z++) {
      grassBlocks.push(x, 4, z);
      if (Math.abs(x + 10) <= 1 && Math.abs(z + 22) <= 1) {
        dirtBlocks.push(x, 3, z);
        if (x === -10 && z === -22) stoneBlocks.push(x, 2, z);
      }
    }
  }
  colliders.push({
    minX: -12.5,
    maxX: -7.5,
    minY: 3.0,
    maxY: 4.5,
    minZ: -24.5,
    maxZ: -19.5,
  });

  // 4. Varied Voxel Trees (Oak, Tall Pine, Compact Bushy)
  const logCoords = [];
  const leafCoords = [];

  for (let i = 0; i < 55; i++) {
    const angle = i * 2.39996;
    const rad = 12 + (i % 6) * 4.2;
    const tx = Math.round(Math.cos(angle) * rad);
    const tz = Math.round(Math.sin(angle) * rad);
    if (Math.abs(tx) > 34 || Math.abs(tz) > 34) continue;
    if (isOnRoad(tx, tz) || Math.abs(tz - 11) < 5) continue;
    if (Math.hypot(tx, tz) < 10) continue;

    const baseY = getColumnBlockY(tx, tz);
    if (baseY < 0 || baseY >= 4) continue;

    const variety = i % 3;
    if (variety === 0) {
      // Classic Broad Oak
      for (let y = 1; y <= 4; y++) logCoords.push(tx, baseY + y, tz);
      for (let lx = -2; lx <= 2; lx++) {
        for (let lz = -2; lz <= 2; lz++) {
          for (let ly = 4; ly <= 5; ly++) {
            if (Math.abs(lx) + Math.abs(lz) <= 3) leafCoords.push(tx + lx, baseY + ly, tz + lz);
          }
        }
      }
      leafCoords.push(tx, baseY + 6, tz);
    } else if (variety === 1) {
      // Tall Pine / Spruce
      for (let y = 1; y <= 6; y++) logCoords.push(tx, baseY + y, tz);
      for (let lx = -2; lx <= 2; lx++) {
        for (let lz = -2; lz <= 2; lz++) {
          if (Math.abs(lx) + Math.abs(lz) <= 2) leafCoords.push(tx + lx, baseY + 3, tz + lz);
        }
      }
      for (let lx = -1; lx <= 1; lx++) {
        for (let lz = -1; lz <= 1; lz++) {
          leafCoords.push(tx + lx, baseY + 5, tz + lz);
        }
      }
      leafCoords.push(tx, baseY + 7, tz);
    } else {
      // Compact Low Bushy Tree
      for (let y = 1; y <= 3; y++) logCoords.push(tx, baseY + y, tz);
      for (let lx = -1; lx <= 1; lx++) {
        for (let lz = -1; lz <= 1; lz++) {
          leafCoords.push(tx + lx, baseY + 3, tz + lz, tx + lx, baseY + 4, tz + lz);
        }
      }
    }

    colliders.push({
      minX: tx - 0.5,
      maxX: tx + 0.5,
      minY: baseY,
      maxY: baseY + 3.5,
      minZ: tz - 0.5,
      maxZ: tz + 0.5,
    });
  }

  // Helper to instantiate voxel batches
  const spawnInstanced = (coords, mat, castShadow = true) => {
    const count = coords.length / 3;
    if (count === 0) return;
    const mesh = new THREE.InstancedMesh(boxGeo, mat, count);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    const d = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      d.position.set(coords[i * 3], coords[i * 3 + 1], coords[i * 3 + 2]);
      d.updateMatrix();
      mesh.setMatrixAt(i, d.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    scene.add(mesh);
    obstacleMeshes.push(mesh);
  };

  spawnInstanced(bridgePlanks, mats.oakPlank, true);
  spawnInstanced(bridgePosts, mats.oakLog, true);
  spawnInstanced(stoneBlocks, mats.stone, true);
  spawnInstanced(grassBlocks, mats.grass, true);
  spawnInstanced(dirtBlocks, mats.dirt, true);
  spawnInstanced(logCoords, mats.oakLog, true);
  spawnInstanced(leafCoords, mats.leaves, true);

  // 5. Flowers & Mushrooms on grass
  const flowerMatRed = new THREE.MeshLambertMaterial({ color: 0xef4444 });
  const flowerMatYellow = new THREE.MeshLambertMaterial({ color: 0xfacc15 });
  for (let i = 0; i < 40; i++) {
    const fx = Math.round(Math.sin(i * 1.7) * 30);
    const fz = Math.round(Math.cos(i * 2.3) * 30);
    if (isOnRoad(fx, fz) || Math.abs(fz - 11) < 4) continue;
    const fy = getColumnBlockY(fx, fz);
    if (fy < 0 || fy > 2) continue;
    const fl = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.32, 0.22),
      i % 2 === 0 ? flowerMatRed : flowerMatYellow
    );
    fl.position.set(fx, fy + 0.66, fz);
    scene.add(fl);
  }

  // 6. Blocky Voxel Clouds
  const clouds = [];
  const cloudMat = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 });
  for (let i = 0; i < 9; i++) {
    const cloud = new THREE.Mesh(new THREE.BoxGeometry(6 + (i % 3) * 3, 1.2, 4), cloudMat);
    cloud.position.set(-40 + i * 10, 21 + (i % 3) * 2, -32 + ((i * 15) % 60));
    scene.add(cloud);
    clouds.push(cloud);
  }

  // 7. Flying Birds
  const birds = [];
  const birdMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
  for (let i = 0; i < 6; i++) {
    const bird = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.12, 0.25), birdMat);
    bird.userData = { angle: i * 1.05, radius: 14 + i * 2.2, height: 13 + (i % 3) * 1.5 };
    scene.add(bird);
    birds.push(bird);
  }

  // 8. Torches around Village
  const torches = [];
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
  [[-2, -5], [2, -5], [-2, 5], [2, 5]].forEach(([tx, tz]) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.2, 0.18), mats.oakLog);
    post.position.set(tx, 1.1, tz);
    scene.add(post);
    const flame = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.28, 0.24), flameMat);
    flame.position.set(tx, 1.8, tz);
    scene.add(flame);
    torches.push(flame);
  });

  // 9. Collectibles
  const collectibles = COLLECTIBLES.map((item) => {
    let geo;
    let mat;
    if (item.kind === "coin") {
      geo = new THREE.BoxGeometry(0.5, 0.5, 0.16);
      mat = mats.gold;
    } else if (item.kind === "token") {
      geo = new THREE.BoxGeometry(0.48, 0.48, 0.48);
      mat = mats.emerald;
    } else {
      geo = new THREE.OctahedronGeometry(0.42, 0);
      mat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.45,
      });
    }
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(item.x, item.y + 0.4, item.z);
    mesh.castShadow = true;
    scene.add(mesh);
    return { ...item, y: item.y + 0.4, mesh, collected: false };
  });

  const updateEnvironment = (now, dt) => {
    for (let i = 0; i < clouds.length; i++) {
      clouds[i].position.x += dt * 0.65;
      if (clouds[i].position.x > 52) clouds[i].position.x = -52;
    }
    for (let i = 0; i < birds.length; i++) {
      const b = birds[i];
      b.userData.angle += dt * 0.35;
      b.position.set(
        Math.cos(b.userData.angle) * b.userData.radius,
        b.userData.height + Math.sin(now * 0.004 + i) * 0.4,
        Math.sin(b.userData.angle) * b.userData.radius
      );
      b.rotation.y = -b.userData.angle;
    }
    for (let i = 0; i < torches.length; i++) {
      const s = 0.85 + Math.sin(now * 0.015 + i * 2) * 0.2;
      torches[i].scale.set(s, s * 1.15, s);
    }
    for (let i = 0; i < collectibles.length; i++) {
      const c = collectibles[i];
      if (!c.collected) {
        c.mesh.rotation.y += dt * 2.2;
        c.mesh.position.y = c.y + Math.sin(now * 0.004 + i) * 0.14;
      }
    }
  };

  return { collectibles, updateEnvironment };
}
