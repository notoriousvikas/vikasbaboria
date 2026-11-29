import * as THREE from "three";

function makeCanvasTex(w, h, drawFn) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  drawFn(ctx);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  return tex;
}

/**
 * Roblox R15-inspired blocky developer avatar with:
 * - Slightly oversized iconic blocky head with expressive face & layered hair
 * - Broad rectangular torso with textured streetwear hoodie & backpack
 * - Separated rectangular articulated upper/lower arms, block hands, legs & sneakers
 */
export function createCharacterModel() {
  const root = new THREE.Group();

  // Procedural Crisp Game Clothing & Face Textures
  const faceTex = makeCanvasTex(64, 64, (ctx) => {
    ctx.fillStyle = "#E5AE85";
    ctx.fillRect(0, 0, 64, 64);
    // Eyebrows
    ctx.fillStyle = "#1E1B24";
    ctx.fillRect(14, 18, 12, 3);
    ctx.fillRect(38, 18, 12, 3);
    // Eyes
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(14, 24, 11, 10);
    ctx.fillRect(39, 24, 11, 10);
    ctx.fillStyle = "#0F172A";
    ctx.fillRect(17, 26, 7, 8);
    ctx.fillRect(41, 26, 7, 8);
    // Eye highlights
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(18, 27, 2, 2);
    ctx.fillRect(42, 27, 2, 2);
    // Confident Smile
    ctx.fillStyle = "#7C3E26";
    ctx.fillRect(24, 44, 16, 3);
    ctx.fillRect(22, 42, 3, 2);
    ctx.fillRect(39, 42, 3, 2);
  });

  const hoodieFrontTex = makeCanvasTex(64, 64, (ctx) => {
    ctx.fillStyle = "#1E3A8A";
    ctx.fillRect(0, 0, 64, 64);
    // Center zipper & inner cream tee
    ctx.fillStyle = "#FEF3C7";
    ctx.fillRect(27, 0, 10, 14);
    ctx.fillStyle = "#94A3B8";
    ctx.fillRect(31, 14, 2, 50);
    // Golden dev emblem on chest
    ctx.fillStyle = "#FFD500";
    ctx.fillRect(14, 16, 10, 10);
    ctx.fillStyle = "#1E3A8A";
    ctx.fillRect(17, 19, 4, 4);
    // Kangaroo pocket & ribbed hem
    ctx.fillStyle = "#172554";
    ctx.fillRect(10, 42, 44, 14);
    ctx.fillRect(0, 58, 64, 6);
  });

  const shoeTex = makeCanvasTex(32, 32, (ctx) => {
    ctx.fillStyle = "#111827";
    ctx.fillRect(0, 0, 32, 24);
    ctx.fillStyle = "#F59E0B";
    ctx.fillRect(0, 10, 32, 4);
    // White rubber sole
    ctx.fillStyle = "#F8FAFC";
    ctx.fillRect(0, 24, 32, 8);
  });

  const skinMat = new THREE.MeshLambertMaterial({ color: 0xe5ae85 });
  const faceMat = new THREE.MeshLambertMaterial({ map: faceTex });
  const hairMat = new THREE.MeshLambertMaterial({ color: 0x1e1b24 });
  const hoodieMat = new THREE.MeshLambertMaterial({ color: 0x1e3a8a });
  const hoodieFrontMat = new THREE.MeshLambertMaterial({ map: hoodieFrontTex });
  const sleeveMat = new THREE.MeshLambertMaterial({ color: 0x2563eb });
  const pantsMat = new THREE.MeshLambertMaterial({ color: 0x1f2937 });
  const shoeMat = new THREE.MeshLambertMaterial({ map: shoeTex });
  const packMat = new THREE.MeshLambertMaterial({ color: 0x78350f });
  const goldMat = new THREE.MeshLambertMaterial({ color: 0xf59e0b });

  // Pelvis (Roblox R15 LowerTorso)
  const pelvis = new THREE.Group();
  pelvis.position.y = 0.94;
  root.add(pelvis);

  const lowerTorso = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.22, 0.42), pantsMat);
  lowerTorso.castShadow = true;
  pelvis.add(lowerTorso);

  // Torso (Roblox R15 UpperTorso)
  const torso = new THREE.Group();
  torso.position.y = 0.12;
  pelvis.add(torso);

  const upperTorso = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.66, 0.44), [
    hoodieMat,
    hoodieMat,
    hoodieMat,
    hoodieMat,
    hoodieFrontMat, // Front (+Z)
    hoodieMat,
  ]);
  upperTorso.position.y = 0.33;
  upperTorso.castShadow = true;
  torso.add(upperTorso);

  // Hoodie Collar & Explorer Backpack
  const collar = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.12, 0.48), sleeveMat);
  collar.position.set(0, 0.66, -0.02);
  torso.add(collar);

  const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.52, 0.22), packMat);
  backpack.position.set(0, 0.34, -0.32);
  backpack.castShadow = true;
  torso.add(backpack);

  const packAccent = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.04), goldMat);
  packAccent.position.set(0, 0.38, -0.44);
  torso.add(packAccent);

  // Iconic Roblox-Style Blocky Head + Layered Swept Hair
  const head = new THREE.Group();
  head.position.y = 0.72;
  torso.add(head);

  const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.6, 0.58), [
    skinMat,
    skinMat,
    hairMat,
    skinMat,
    faceMat, // Front (+Z)
    hairMat,
  ]);
  headMesh.position.y = 0.3;
  headMesh.castShadow = true;
  head.add(headMesh);

  // Layered Hair Volume
  const hairTop = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.16, 0.64), hairMat);
  hairTop.position.set(0, 0.62, -0.01);
  hairTop.castShadow = true;
  head.add(hairTop);

  const hairBang = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.1, 0.16), hairMat);
  hairBang.position.set(0.06, 0.54, 0.28);
  head.add(hairBang);

  const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.44, 0.14), hairMat);
  hairBack.position.set(0, 0.34, -0.28);
  head.add(hairBack);

  // Separated Rectangular Articulated Arms (R15)
  const buildArm = (side) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.58, 0.56, 0);
    torso.add(shoulder);

    const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.38, 0.3), sleeveMat);
    upperArm.position.y = -0.16;
    upperArm.castShadow = true;
    shoulder.add(upperArm);

    const elbow = new THREE.Group();
    elbow.position.y = -0.36;
    shoulder.add(elbow);

    const forearm = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.32, 0.28), hoodieMat);
    forearm.position.y = -0.16;
    forearm.castShadow = true;
    elbow.add(forearm);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.24), skinMat);
    hand.position.y = -0.38;
    hand.castShadow = true;
    elbow.add(hand);

    return { shoulder, elbow };
  };

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  // Separated Rectangular Articulated Legs & Sneakers (R15)
  const buildLeg = (side) => {
    const hip = new THREE.Group();
    hip.position.set(side * 0.21, -0.06, 0);
    pelvis.add(hip);

    const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.38, 0.34), pantsMat);
    thigh.position.y = -0.2;
    thigh.castShadow = true;
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.y = -0.4;
    hip.add(knee);

    const shin = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.34, 0.32), pantsMat);
    shin.position.y = -0.17;
    shin.castShadow = true;
    knee.add(shin);

    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.18, 0.44), shoeMat);
    shoe.position.set(0, -0.39, 0.05);
    shoe.castShadow = true;
    knee.add(shoe);

    return { hip, knee };
  };

  const leftLeg = buildLeg(-1);
  const rightLeg = buildLeg(1);

  return {
    root,
    pelvis,
    torso,
    head,
    leftShoulder: leftArm.shoulder,
    leftElbow: leftArm.elbow,
    rightShoulder: rightArm.shoulder,
    rightElbow: rightArm.elbow,
    leftHip: leftLeg.hip,
    leftKnee: leftLeg.knee,
    rightHip: rightLeg.hip,
    rightKnee: rightLeg.knee,
  };
}
