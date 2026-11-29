import * as THREE from "three";

function createPixelCanvas(drawFn) {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext("2d");
  drawFn(ctx);
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function noiseFill(ctx, palette, seed = 1) {
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
      ctx.fillRect(x, y, 1, 1);
    }
  }
}

export function createVoxelMaterials() {
  const grassTop = createPixelCanvas((ctx) => {
    noiseFill(ctx, ["#55A630", "#4E9A2B", "#62B63A", "#468C25"], 11);
  });

  const grassSide = createPixelCanvas((ctx) => {
    noiseFill(ctx, ["#8B5A2B", "#7D4E24", "#6E431D", "#9A6736"], 23);
    for (let x = 0; x < 16; x++) {
      const drop = 3 + ((x * 7) % 3);
      ctx.fillStyle = x % 2 === 0 ? "#55A630" : "#468C25";
      ctx.fillRect(x, 0, 1, drop);
    }
  });

  const dirtTex = createPixelCanvas((ctx) => {
    noiseFill(ctx, ["#8B5A2B", "#7A4C22", "#683F1A", "#9B6735"], 31);
  });

  const stoneTex = createPixelCanvas((ctx) => {
    noiseFill(ctx, ["#78716C", "#6B655E", "#878079", "#57534E"], 47);
  });

  const cobbleTex = createPixelCanvas((ctx) => {
    noiseFill(ctx, ["#6B7280", "#4B5563", "#9CA3AF", "#374151"], 59);
    ctx.fillStyle = "#1F2937";
    ctx.fillRect(0, 5, 16, 1);
    ctx.fillRect(0, 11, 16, 1);
    ctx.fillRect(7, 0, 1, 6);
    ctx.fillRect(12, 6, 1, 5);
  });

  const oakLogTex = createPixelCanvas((ctx) => {
    noiseFill(ctx, ["#51351F", "#422A17", "#614127"], 71);
    ctx.fillStyle = "#362111";
    ctx.fillRect(3, 0, 1, 16);
    ctx.fillRect(9, 0, 1, 16);
    ctx.fillRect(13, 0, 1, 16);
  });

  const oakPlankTex = createPixelCanvas((ctx) => {
    noiseFill(ctx, ["#B47B44", "#A36B36", "#C38B52"], 83);
    ctx.fillStyle = "#6B421D";
    ctx.fillRect(0, 4, 16, 1);
    ctx.fillRect(0, 9, 16, 1);
    ctx.fillRect(0, 14, 16, 1);
  });

  const leavesTex = createPixelCanvas((ctx) => {
    noiseFill(ctx, ["#267326", "#1E5C1E", "#348C34", "#184A18"], 97);
  });

  const obsidianTex = createPixelCanvas((ctx) => {
    noiseFill(ctx, ["#181226", "#231938", "#0F0B19", "#312250"], 109);
  });

  const redstoneTex = createPixelCanvas((ctx) => {
    noiseFill(ctx, ["#B91C1C", "#DC2626", "#991B1B", "#EF4444"], 127);
    ctx.fillStyle = "#FFD500";
    ctx.fillRect(6, 6, 4, 4);
  });

  const emeraldTex = createPixelCanvas((ctx) => {
    noiseFill(ctx, ["#10B981", "#059669", "#34D399", "#047857"], 139);
    ctx.fillStyle = "#ECFDF5";
    ctx.fillRect(5, 5, 3, 3);
  });

  const goldTex = createPixelCanvas((ctx) => {
    noiseFill(ctx, ["#EAB308", "#FACC15", "#CA8A04", "#FEF08A"], 151);
  });

  const quartzTex = createPixelCanvas((ctx) => {
    noiseFill(ctx, ["#F3F4F6", "#E5E7EB", "#FFFFFF"], 163);
    ctx.fillStyle = "#D1D5DB";
    ctx.fillRect(0, 15, 16, 1);
    ctx.fillRect(15, 0, 1, 16);
  });

  const grassBlockMat = [
    new THREE.MeshLambertMaterial({ map: grassSide }),
    new THREE.MeshLambertMaterial({ map: grassSide }),
    new THREE.MeshLambertMaterial({ map: grassTop }),
    new THREE.MeshLambertMaterial({ map: dirtTex }),
    new THREE.MeshLambertMaterial({ map: grassSide }),
    new THREE.MeshLambertMaterial({ map: grassSide }),
  ];

  return {
    grass: grassBlockMat,
    dirt: new THREE.MeshLambertMaterial({ map: dirtTex }),
    stone: new THREE.MeshLambertMaterial({ map: stoneTex }),
    cobble: new THREE.MeshLambertMaterial({ map: cobbleTex }),
    oakLog: new THREE.MeshLambertMaterial({ map: oakLogTex }),
    oakPlank: new THREE.MeshLambertMaterial({ map: oakPlankTex }),
    leaves: new THREE.MeshLambertMaterial({ map: leavesTex }),
    obsidian: new THREE.MeshLambertMaterial({ map: obsidianTex }),
    redstone: new THREE.MeshLambertMaterial({ map: redstoneTex }),
    emerald: new THREE.MeshLambertMaterial({ map: emeraldTex }),
    gold: new THREE.MeshLambertMaterial({ map: goldTex }),
    quartz: new THREE.MeshLambertMaterial({ map: quartzTex }),
    water: new THREE.MeshLambertMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.78,
    }),
    glass: new THREE.MeshLambertMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.55,
    }),
  };
}
