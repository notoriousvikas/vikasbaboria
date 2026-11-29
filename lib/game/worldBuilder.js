import * as THREE from "three";
import { createVoxelMaterials } from "./textures";
import { COLLECTIBLE_DIAMONDS } from "@/data/world";

function createSignSprite(text, bgColor = "#141720", borderColor = "#FFD500") {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 502, 118);

  ctx.fillStyle = "#FFF0C2";
  ctx.font = "bold 34px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 256, 66);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(5.4, 1.35, 1);
  return sprite;
}

export function buildVoxelPlayer() {
  const group = new THREE.Group();

  const skinMat = new THREE.MeshLambertMaterial({ color: 0xd99b72 });
  const hairMat = new THREE.MeshLambertMaterial({ color: 0x2a1b12 });
  const bandMat = new THREE.MeshLambertMaterial({ color: 0xc81919 });
  const shirtMat = new THREE.MeshLambertMaterial({ color: 0x38bdf8 });
  const pantsMat = new THREE.MeshLambertMaterial({ color: 0x1e3a8a });
  const bootMat = new THREE.MeshLambertMaterial({ color: 0x51351f });

  // Head
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.55), skinMat);
  head.position.y = 1.48;
  head.castShadow = true;
  group.add(head);

  const hair = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.18, 0.58), hairMat);
  hair.position.y = 1.7;
  group.add(hair);

  const band = new THREE.Mesh(new THREE.BoxGeometry(0.59, 0.1, 0.59), bandMat);
  band.position.y = 1.58;
  group.add(band);

  // Torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.68, 0.3), shirtMat);
  torso.position.y = 0.88;
  torso.castShadow = true;
  group.add(torso);

  // Arms
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.64, 0.24), shirtMat);
  leftArm.position.set(-0.4, 0.88, 0);
  leftArm.castShadow = true;
  group.add(leftArm);

  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.64, 0.24), shirtMat);
  rightArm.position.set(0.4, 0.88, 0);
  rightArm.castShadow = true;
  group.add(rightArm);

  // Legs
  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.56, 0.26), pantsMat);
  leftLeg.position.set(-0.14, 0.28, 0);
  leftLeg.castShadow = true;
  group.add(leftLeg);

  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.56, 0.26), pantsMat);
  rightLeg.position.set(0.14, 0.28, 0);
  rightLeg.castShadow = true;
  group.add(rightLeg);

  const leftBoot = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.28), bootMat);
  leftBoot.position.set(-0.14, 0.07, 0);
  group.add(leftBoot);

  const rightBoot = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.28), bootMat);
  rightBoot.position.set(0.14, 0.07, 0);
  group.add(rightBoot);

  return { group, leftArm, rightArm, leftLeg, rightLeg };
}

export function buildVoxelWorld(scene) {
  const mats = createVoxelMaterials();
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);

  const buckets = {
    grass: [],
    dirt: [],
    stone: [],
    cobble: [],
    oakLog: [],
    oakPlank: [],
    leaves: [],
    obsidian: [],
    redstone: [],
    emerald: [],
    gold: [],
    quartz: [],
    water: [],
    glass: [],
  };

  const colliders = [];

  const addBlock = (type, x, y, z, solid = true) => {
    buckets[type].push(x, y, z);
    if (solid && y >= 1) {
      colliders.push({
        minX: x - 0.5,
        maxX: x + 0.5,
        minY: y - 0.5,
        maxY: y + 0.5,
        minZ: z - 0.5,
        maxZ: z + 0.5,
      });
    }
  };

  // Helper to check if a coordinate is a cobblestone road
  const isRoad = (x, z) => {
    if (Math.abs(x) <= 1 && z >= -26 && z <= 22) return true; // Main N-S road
    if (Math.abs(z) <= 1 && x >= -18 && x <= 22) return true; // Main E-W road
    if (Math.abs(x - 18) <= 1 && z >= -14 && z <= 20) return true; // Building District Ave
    if (Math.abs(z + 10) <= 1 && x >= -18 && x <= 0) return true; // To Inventory House
    if (Math.abs(z - 14) <= 1 && x >= -16 && x <= 0) return true; // To Quest Board
    return false;
  };

  // 1. Base Ground Island (-44..44) + Pond
  for (let x = -44; x <= 44; x++) {
    for (let z = -44; z <= 44; z++) {
      const inPond = x >= -15 && x <= -7 && z >= 19 && z <= 26;
      if (inPond) {
        addBlock("dirt", x, -1, z, false);
        addBlock("water", x, 0, z, false);
      } else if (isRoad(x, z)) {
        addBlock("cobble", x, 0, z, false);
      } else {
        addBlock("grass", x, 0, z, false);
      }
    }
  }

  // 2. Distant Perimeter Stone & Grass Hills
  for (let i = -44; i <= 44; i += 2) {
    const h1 = 2 + Math.abs((i * 3) % 4);
    const h2 = 2 + Math.abs((i * 5) % 5);
    for (let y = 1; y <= h1; y++) {
      addBlock(y === h1 ? "grass" : "stone", i, y, -43, true);
      addBlock(y === h1 ? "grass" : "stone", i, y, 43, true);
    }
    for (let y = 1; y <= h2; y++) {
      addBlock(y === h2 ? "grass" : "stone", -43, y, i, true);
      addBlock(y === h2 ? "grass" : "stone", 43, y, i, true);
    }
  }

  // 3. Oak Trees placed around scenic edges
  const treeSpots = [
    [-8, -12], [9, -18], [-28, 4], [-25, 22], [29, 14], [28, -24], [-10, -24], [10, 29], [-28, -22],
  ];
  for (const [tx, tz] of treeSpots) {
    for (let y = 1; y <= 4; y++) addBlock("oakLog", tx, y, tz, true);
    for (let lx = -2; lx <= 2; lx++) {
      for (let lz = -2; lz <= 2; lz++) {
        for (let ly = 4; ly <= 5; ly++) {
          if (Math.abs(lx) + Math.abs(lz) <= 3) {
            addBlock("leaves", tx + lx, ly, tz + lz, false);
          }
        }
      }
    }
    addBlock("leaves", tx, 6, tz, false);
  }

  // 4. Spawn Village Notice Board (0, -5)
  addBlock("oakLog", -1, 1, -6, true);
  addBlock("oakLog", 1, 1, -6, true);
  addBlock("oakPlank", -1, 2, -6, true);
  addBlock("oakPlank", 0, 2, -6, true);
  addBlock("oakPlank", 1, 2, -6, true);
  addBlock("gold", 0, 3, -6, true);
  const spawnSign = createSignSprite("SPAWN VILLAGE • ABOUT ME", "#141720", "#55A630");
  spawnSign.position.set(0, 4.4, -6);
  scene.add(spawnSign);

  // 5. Building 1: getNotify Comms Tower (18, -14)
  for (let x = 16; x <= 20; x++) {
    for (let z = -16; z <= -12; z++) {
      for (let y = 1; y <= 6; y++) {
        const isEdge = x === 16 || x === 20 || z === -16 || z === -12;
        if (isEdge && !(x === 18 && z === -12 && y <= 2)) {
          addBlock(y % 2 === 0 ? "stone" : "redstone", x, y, z, true);
        }
      }
    }
  }
  addBlock("redstone", 18, 7, -14, true);
  addBlock("gold", 18, 8, -14, true);
  const gnSign = createSignSprite("getNotify • COMMS TOWER", "#1A1111", "#C81919");
  gnSign.position.set(18, 9.6, -14);
  scene.add(gnSign);

  // 6. Building 2: AyuRaksha Medical Facility (22, 4)
  for (let x = 20; x <= 25; x++) {
    for (let z = 1; z <= 7; z++) {
      for (let y = 1; y <= 4; y++) {
        const isEdge = x === 20 || x === 25 || z === 1 || z === 7 || y === 4;
        if (isEdge && !(x === 20 && z >= 3 && z <= 5 && y <= 2)) {
          addBlock(y === 4 ? "emerald" : "quartz", x, y, z, true);
        }
      }
    }
  }
  const ayuSign = createSignSprite("AyuRaksha • MEDICAL LAB", "#0B1F18", "#10B981");
  ayuSign.position.set(22.5, 5.8, 4);
  scene.add(ayuSign);

  // 7. Building 3: NAC Cinema (16, 20)
  for (let x = 13; x <= 19; x++) {
    for (let z = 18; z <= 23; z++) {
      for (let y = 1; y <= 4; y++) {
        const isEdge = x === 13 || x === 19 || z === 18 || z === 23 || y === 4;
        if (isEdge && !(z === 18 && x >= 15 && x <= 17 && y <= 2)) {
          addBlock(y === 3 ? "gold" : "obsidian", x, y, z, true);
        }
      }
    }
  }
  const nacSign = createSignSprite("NAC • CINEMA", "#1B160B", "#FFD500");
  nacSign.position.set(16, 5.8, 20.5);
  scene.add(nacSign);

  // 8. Building 4: Campux Trading Hall (0, 22)
  for (let x = -3; x <= 3; x++) {
    for (let z = 20; z <= 25; z++) {
      for (let y = 1; y <= 4; y++) {
        const isEdge = x === -3 || x === 3 || z === 20 || z === 25 || y === 4;
        if (isEdge && !(z === 20 && Math.abs(x) <= 1 && y <= 2)) {
          addBlock(y === 4 ? "oakLog" : "oakPlank", x, y, z, true);
        }
      }
    }
  }
  const campuxSign = createSignSprite("Campux • TRADING HALL", "#1C140C", "#D97706");
  campuxSign.position.set(0, 5.8, 22.5);
  scene.add(campuxSign);

  // 9. Inventory House (-18, -10)
  for (let x = -21; x <= -15; x++) {
    for (let z = -13; z <= -7; z++) {
      for (let y = 1; y <= 4; y++) {
        const isEdge = x === -21 || x === -15 || z === -13 || z === -7 || y === 4;
        if (isEdge && !(x === -15 && z >= -11 && z <= -9 && y <= 2)) {
          addBlock(y === 1 ? "cobble" : "oakPlank", x, y, z, true);
        }
      }
    }
  }
  const invSign = createSignSprite("INVENTORY • TECH SKILLS", "#0E1A26", "#48BDF2");
  invSign.position.set(-18, 5.8, -10);
  scene.add(invSign);

  // 10. Quest Board (-16, 14)
  for (let x = -18; x <= -14; x++) {
    addBlock("oakLog", x, 1, 14, true);
    addBlock("oakPlank", x, 2, 14, true);
    addBlock("gold", x, 3, 14, true);
  }
  const questSign = createSignSprite("QUEST BOARD • ACHIEVEMENTS", "#1C160B", "#FFD500");
  questSign.position.set(-16, 4.6, 14);
  scene.add(questSign);

  // 11. Nether Portal (0, -28)
  for (let x = -2; x <= 2; x++) {
    addBlock("obsidian", x, 1, -29, true);
    addBlock("obsidian", x, 6, -29, true);
  }
  for (let y = 2; y <= 5; y++) {
    addBlock("obsidian", -2, y, -29, true);
    addBlock("obsidian", 2, y, -29, true);
  }
  const portalMat = new THREE.MeshBasicMaterial({
    color: 0x9333ea,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
  });
  const portalPlane = new THREE.Mesh(new THREE.PlaneGeometry(3, 4), portalMat);
  portalPlane.position.set(0, 3.5, -29);
  scene.add(portalPlane);

  const portalSign = createSignSprite("NETHER PORTAL • CONTACT", "#160B24", "#A855F7");
  portalSign.position.set(0, 7.6, -29);
  scene.add(portalSign);

  // Build InstancedMeshes for all block buckets
  const dummy = new THREE.Object3D();
  Object.entries(buckets).forEach(([type, coords]) => {
    const count = coords.length / 3;
    if (count === 0) return;
    const mesh = new THREE.InstancedMesh(boxGeo, mats[type], count);
    mesh.receiveShadow = true;
    mesh.castShadow = type !== "grass" && type !== "cobble" && type !== "water";

    for (let i = 0; i < count; i++) {
      dummy.position.set(coords[i * 3], coords[i * 3 + 1], coords[i * 3 + 2]);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    scene.add(mesh);
  });

  // 12. Collectible Diamonds
  const diamondGeo = new THREE.OctahedronGeometry(0.42, 0);
  const diamondMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    roughness: 0.2,
    metalness: 0.5,
  });
  const diamonds = COLLECTIBLE_DIAMONDS.map((d) => {
    const mesh = new THREE.Mesh(diamondGeo, diamondMat);
    mesh.position.set(d.x, d.y, d.z);
    mesh.castShadow = true;
    scene.add(mesh);
    return { ...d, mesh, collected: false };
  });

  // 13. Drifting Clouds
  const clouds = [];
  const cloudMat = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 });
  for (let i = 0; i < 8; i++) {
    const cloud = new THREE.Mesh(new THREE.BoxGeometry(6 + (i % 3) * 3, 1.2, 4 + (i % 2) * 2), cloudMat);
    cloud.position.set(-35 + i * 11, 18 + (i % 3) * 2, -28 + ((i * 13) % 50));
    scene.add(cloud);
    clouds.push(cloud);
  }

  return { colliders, portalPlane, diamonds, clouds };
}
