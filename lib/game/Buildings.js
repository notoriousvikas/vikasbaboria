import * as THREE from "three";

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
  ctx.font = "bold 30px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 256, 66);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sprite.scale.set(5.4, 1.35, 1);
  return sprite;
}

/**
 * Handcrafted Minecraft-inspired voxel buildings using pixel-art block materials.
 */
export function buildWorldBuildings(scene, colliders, obstacleMeshes, mats) {
  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  const buckets = {
    cobble: [],
    stone: [],
    oakLog: [],
    oakPlank: [],
    quartz: [],
    emerald: [],
    redstone: [],
    gold: [],
    obsidian: [],
    glass: [],
  };

  const addBlock = (type, x, y, z, solid = true) => {
    buckets[type].push(x, y, z);
    if (solid) {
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

  // 1. Spawn Village Notice Board (0, -6)
  addBlock("oakLog", -1, 1, -6);
  addBlock("oakLog", 1, 1, -6);
  addBlock("oakPlank", -1, 2, -6);
  addBlock("oakPlank", 0, 2, -6);
  addBlock("oakPlank", 1, 2, -6);
  addBlock("gold", 0, 3, -6);
  const s1 = createSignSprite("SPAWN VILLAGE • ABOUT ME", "#141720", "#55A630");
  s1.position.set(0, 4.6, -6);
  scene.add(s1);

  // 2. getNotify — Voxel Comms Tower (20, -15)
  for (let x = 18; x <= 22; x++) {
    for (let z = -17; z <= -13; z++) {
      for (let y = 1; y <= 6; y++) {
        const isEdge = x === 18 || x === 22 || z === -17 || z === -13;
        if (isEdge && !(x === 20 && z === -13 && y <= 2)) {
          addBlock(y % 2 === 0 ? "stone" : "redstone", x, y, z);
        }
      }
    }
  }
  addBlock("redstone", 20, 7, -15);
  addBlock("gold", 20, 8, -15);
  const s2 = createSignSprite("getNotify • COMMS HQ", "#1F1111", "#EF4444");
  s2.position.set(20, 9.8, -15);
  scene.add(s2);

  // 3. AyuRaksha — White & Emerald Medical Research Facility (24, 3)
  for (let x = 21; x <= 27; x++) {
    for (let z = 0; z <= 6; z++) {
      for (let y = 1; y <= 4; y++) {
        const isEdge = x === 21 || x === 27 || z === 0 || z === 6 || y === 4;
        if (isEdge && !(x === 21 && z >= 2 && z <= 4 && y <= 2)) {
          addBlock(y === 4 ? "emerald" : y === 2 && x === 21 ? "glass" : "quartz", x, y, z);
        }
      }
    }
  }
  const s3 = createSignSprite("AyuRaksha • MEDICAL LAB", "#0A221A", "#10B981");
  s3.position.set(24, 6.2, 3);
  scene.add(s3);

  // 4. NAC — Voxel Cinema District (18, 22)
  for (let x = 15; x <= 21; x++) {
    for (let z = 19; z <= 25; z++) {
      for (let y = 1; y <= 4; y++) {
        const isEdge = x === 15 || x === 21 || z === 19 || z === 25 || y === 4;
        if (isEdge && !(z === 19 && x >= 17 && x <= 19 && y <= 2)) {
          addBlock(y === 3 ? "gold" : "obsidian", x, y, z);
        }
      }
    }
  }
  const s4 = createSignSprite("NAC • CINEMA DISTRICT", "#1C160A", "#FFD500");
  s4.position.set(18, 6.2, 22);
  scene.add(s4);

  // 5. Campux — Academy & Trading Hall (0, 24)
  for (let x = -3; x <= 3; x++) {
    for (let z = 21; z <= 27; z++) {
      for (let y = 1; y <= 4; y++) {
        const isEdge = x === -3 || x === 3 || z === 21 || z === 27 || y === 4;
        if (isEdge && !(z === 21 && Math.abs(x) <= 1 && y <= 2)) {
          addBlock(y === 4 ? "oakLog" : y === 2 && z === 21 ? "glass" : "oakPlank", x, y, z);
        }
      }
    }
  }
  const s5 = createSignSprite("Campux • TRADING HALL", "#1E140B", "#F59E0B");
  s5.position.set(0, 6.2, 24);
  scene.add(s5);

  // 6. Inventory Workshop (-20, -10)
  for (let x = -23; x <= -17; x++) {
    for (let z = -13; z <= -7; z++) {
      for (let y = 1; y <= 4; y++) {
        const isEdge = x === -23 || x === -17 || z === -13 || z === -7 || y === 4;
        if (isEdge && !(x === -17 && z >= -11 && z <= -9 && y <= 2)) {
          addBlock(y === 1 ? "cobble" : y === 2 && x === -17 ? "glass" : "oakPlank", x, y, z);
        }
      }
    }
  }
  const s6 = createSignSprite("INVENTORY • TECH SKILLS", "#0E1C28", "#48BDF2");
  s6.position.set(-20, 6.2, -10);
  scene.add(s6);

  // 7. Quest Board (-18, 18)
  for (let x = -20; x <= -16; x++) {
    addBlock("oakLog", x, 1, 18);
    addBlock("oakPlank", x, 2, 18);
    addBlock("gold", x, 3, 18);
  }
  const s7 = createSignSprite("QUEST BOARD • MILESTONES", "#1B160B", "#FFD500");
  s7.position.set(-18, 4.8, 18);
  scene.add(s7);

  // 8. Secret Cave / Underground Lab (-30, 25)
  for (let x = -32; x <= -28; x++) {
    for (let z = 23; z <= 27; z++) {
      for (let y = 1; y <= 3; y++) {
        const isEdge = x === -32 || x === -28 || z === 23 || z === 27 || y === 3;
        if (isEdge && !(z === 23 && Math.abs(x + 30) <= 1 && y <= 2)) {
          addBlock("stone", x, y, z);
        }
      }
    }
  }
  const caveCrystal = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.6, 0),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.7 })
  );
  caveCrystal.position.set(-30, 4.4, 25);
  scene.add(caveCrystal);
  const s8 = createSignSprite("SECRET DEVELOPER CAVE", "#0B192C", "#38BDF8");
  s8.position.set(-30, 5.8, 25);
  scene.add(s8);

  // 9. Nether Portal (0, -30)
  for (let x = -2; x <= 2; x++) {
    addBlock("obsidian", x, 1, -30);
    addBlock("obsidian", x, 6, -30);
  }
  for (let y = 2; y <= 5; y++) {
    addBlock("obsidian", -2, y, -30);
    addBlock("obsidian", 2, y, -30);
  }
  const portalPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(3, 4),
    new THREE.MeshBasicMaterial({ color: 0x9333ea, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
  );
  portalPlane.position.set(0, 3.5, -30);
  scene.add(portalPlane);

  const s9 = createSignSprite("NETHER PORTAL • CONTACT", "#160B24", "#A855F7");
  s9.position.set(0, 7.6, -30);
  scene.add(s9);

  // Instantiate all building blocks
  const dummy = new THREE.Object3D();
  Object.entries(buckets).forEach(([type, coords]) => {
    const count = coords.length / 3;
    if (count === 0) return;
    const mesh = new THREE.InstancedMesh(boxGeo, mats[type], count);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    for (let i = 0; i < count; i++) {
      dummy.position.set(coords[i * 3], coords[i * 3 + 1], coords[i * 3 + 2]);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    scene.add(mesh);
    obstacleMeshes.push(mesh);
  });

  return { portalPlane, caveCrystal };
}
