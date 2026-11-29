import * as THREE from "three";
import { createVoxelMaterials } from "./textures";

export function isOnRoad(x, z) {
  const rx = Math.round(x);
  const rz = Math.round(z);
  if (Math.abs(rx) <= 1 && rz >= -28 && rz <= 24) return true;
  if (Math.abs(rz) <= 1 && rx >= -20 && rx <= 24) return true;
  if (Math.abs(rx - 20) <= 1 && rz >= -15 && rz <= 22) return true;
  if (Math.abs(rz + 10) <= 1 && rx >= -20 && rx <= 0) return true;
  if (Math.abs(rz - 18) <= 1 && rx >= -18 && rx <= 0) return true;
  return false;
}

/**
 * Integer-stepped Minecraft voxel terrain height.
 * Returns the top Y surface (blockY + 0.5) at any (x, z).
 */
export function getColumnBlockY(ix, iz) {
  const distCenter = Math.hypot(ix, iz);

  // River channel around z = 11
  const riverCenterZ = 11 + Math.round(Math.sin(ix * 0.14) * 2);
  if (Math.abs(iz - riverCenterZ) <= 2) {
    return -1; // Riverbed
  }

  // Keep central village & building pads clean and level
  if (distCenter < 15 || isOnRoad(ix, iz)) {
    return 0;
  }

  // Keep building footprints level
  const pads = [
    [20, -15], [24, 3], [18, 22], [0, 24], [-20, -10], [-18, 18], [-30, 25], [0, -30],
  ];
  for (const [px, pz] of pads) {
    if (Math.abs(ix - px) <= 5 && Math.abs(iz - pz) <= 5) return 0;
  }

  // Western waterfall cliff
  if (ix <= -34 && iz >= 5 && iz <= 17) {
    return 5;
  }

  // Perimeter terraced voxel mountains
  const edge = Math.max(Math.abs(ix), Math.abs(iz));
  if (edge >= 37) {
    const step = edge - 36;
    const ridge = Math.abs(Math.round(Math.sin(ix * 0.22) * Math.cos(iz * 0.22) * 3));
    return Math.min(9, step + ridge);
  }

  // Gentle terraced hills in outer meadow
  const hillNoise = Math.sin(ix * 0.14) * Math.cos(iz * 0.14);
  if (hillNoise > 0.45 && distCenter > 18) return 2;
  if (hillNoise > 0.18 && distCenter > 16) return 1;
  return 0;
}

export function getTerrainHeight(x, z) {
  const ix = Math.round(x);
  const iz = Math.round(z);
  const by = getColumnBlockY(ix, iz);
  return by + 0.5;
}

export function buildTerrainMesh(scene, colliders) {
  const mats = createVoxelMaterials();
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);

  const buckets = {
    grass: [],
    dirt: [],
    stone: [],
    cobble: [],
    water: [],
  };

  for (let x = -46; x <= 46; x++) {
    for (let z = -46; z <= 46; z++) {
      const topY = getColumnBlockY(x, z);

      if (topY === -1) {
        // Riverbed dirt + water surface at y = 0
        buckets.dirt.push(x, -1, z);
        buckets.water.push(x, 0, z);
        continue;
      }

      if (topY === 0 && isOnRoad(x, z)) {
        buckets.cobble.push(x, 0, z);
      } else if (topY >= 5) {
        buckets.stone.push(x, topY, z);
      } else {
        buckets.grass.push(x, topY, z);
      }

      // Exposed dirt & stone layers beneath elevated blocks
      for (let y = topY - 1; y >= 0; y--) {
        const isEdge =
          getColumnBlockY(x + 1, z) < y ||
          getColumnBlockY(x - 1, z) < y ||
          getColumnBlockY(x, z + 1) < y ||
          getColumnBlockY(x, z - 1) < y;
        if (isEdge) {
          buckets[y <= topY - 3 || topY >= 5 ? "stone" : "dirt"].push(x, y, z);
        }
      }

      // Solid collider for tall cliffs (>= 2 blocks high)
      if (topY >= 2) {
        colliders.push({
          minX: x - 0.5,
          maxX: x + 0.5,
          minY: 0,
          maxY: topY + 0.5,
          minZ: z - 0.5,
          maxZ: z + 0.5,
        });
      }
    }
  }

  const dummy = new THREE.Object3D();
  Object.entries(buckets).forEach(([type, coords]) => {
    const count = coords.length / 3;
    if (count === 0) return;
    const mesh = new THREE.InstancedMesh(boxGeo, mats[type], count);
    mesh.receiveShadow = true;
    mesh.castShadow = type !== "water" && type !== "cobble";
    for (let i = 0; i < count; i++) {
      dummy.position.set(coords[i * 3], coords[i * 3 + 1], coords[i * 3 + 2]);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    scene.add(mesh);
  });

  return mats;
}
