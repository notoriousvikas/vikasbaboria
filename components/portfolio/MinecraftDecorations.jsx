import React from "react";

/**
 * Custom Pixel-Art Vikas Avatar with idle breathing animation,
 * Indian comic headband, sky-blue tunic, and emerald code block.
 */
export function MinecraftAvatar({ size = 128, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      shapeRendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
      className={`mc-avatar-idle ${className}`}
      aria-label="Vikas Baboria pixel-art character"
    >
      {/* Ground Shadow */}
      <rect x="8" y="29" width="16" height="2" fill="rgba(0,0,0,0.35)" />

      {/* Hair & Head */}
      <rect x="10" y="3" width="12" height="10" fill="#2A1B12" stroke="#000" strokeWidth="0.6" />
      <rect x="11" y="6" width="10" height="7" fill="#D99B72" />
      {/* Indian Comic Headband */}
      <rect x="10" y="5" width="12" height="2" fill="#C81919" />
      <rect x="14" y="5" width="4" height="2" fill="#FFD500" />
      {/* Eyes */}
      <rect x="12" y="8" width="2" height="2" fill="#FFFFFF" />
      <rect x="13" y="8" width="1" height="2" fill="#10265C" />
      <rect x="18" y="8" width="2" height="2" fill="#FFFFFF" />
      <rect x="18" y="8" width="1" height="2" fill="#10265C" />
      {/* Smile */}
      <rect x="14" y="11" width="4" height="1" fill="#51351F" />

      {/* Torso */}
      <rect x="10" y="13" width="12" height="9" fill="#48BDF2" stroke="#000" strokeWidth="0.6" />
      <rect x="15" y="13" width="2" height="9" fill="#10265C" />
      <rect x="13" y="15" width="6" height="2" fill="#FFD500" />

      {/* Left Arm */}
      <rect x="6" y="13" width="4" height="8" fill="#D99B72" stroke="#000" strokeWidth="0.6" />
      <rect x="6" y="13" width="4" height="3" fill="#48BDF2" />

      {/* Right Arm + Emerald Block */}
      <rect x="22" y="13" width="4" height="8" fill="#D99B72" stroke="#000" strokeWidth="0.6" />
      <rect x="22" y="13" width="4" height="3" fill="#48BDF2" />
      <rect x="24" y="8" width="6" height="6" fill="#55A630" stroke="#000" strokeWidth="0.6" />
      <rect x="25" y="9" width="4" height="2" fill="#FFD500" />

      {/* Legs & Boots */}
      <rect x="10" y="22" width="5" height="7" fill="#10265C" stroke="#000" strokeWidth="0.6" />
      <rect x="17" y="22" width="5" height="7" fill="#10265C" stroke="#000" strokeWidth="0.6" />
      <rect x="10" y="27" width="5" height="2" fill="#51351F" />
      <rect x="17" y="27" width="5" height="2" fill="#51351F" />
    </svg>
  );
}

/**
 * Multi-layered Minecraft World Landscape with Parallax Layers:
 * Sky, Sun/Moon, Clouds, Distant Mountains, Midground Trees, Grass/Dirt/Stone & Water.
 */
export function MinecraftWorldBackdrop({ scrollY = 0 }) {
  const mountainShift = Math.min(scrollY * 0.08, 28);
  const forestShift = Math.min(scrollY * 0.14, 42);

  return (
    <div className="mc-world-backdrop" aria-hidden="true">
      {/* Pixel Sun / Moon */}
      <div className="mc-celestial-body" />

      {/* Drifting Block Clouds */}
      <div className="mc-cloud mc-cloud-1" />
      <div className="mc-cloud mc-cloud-2" />
      <div className="mc-cloud mc-cloud-3" />

      {/* Subtle Ambient Pixel Particles */}
      <span className="mc-particle p1" />
      <span className="mc-particle p2" />
      <span className="mc-particle p3" />

      {/* Layer 1: Distant Block Mountains (Parallax) */}
      <svg
        className="mc-terrain-layer"
        style={{ transform: `translateY(${mountainShift}px)` }}
        viewBox="0 0 1200 320"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
      >
        <polygon
          points="0,320 0,180 80,180 80,130 170,130 170,90 260,90 260,145 360,145 360,190 480,190 480,120 570,120 570,75 670,75 670,130 780,130 780,175 890,175 890,105 990,105 990,68 1090,68 1090,125 1200,125 1200,320"
          fill="#10265C"
          opacity="0.38"
        />
        {/* Snow caps on tall peaks */}
        <rect x="570" y="75" width="100" height="12" fill="#FFF0C2" opacity="0.55" />
        <rect x="990" y="68" width="100" height="12" fill="#FFF0C2" opacity="0.55" />
      </svg>

      {/* Layer 2: Midground Forest & Oak Trees (Parallax) */}
      <svg
        className="mc-terrain-layer"
        style={{ transform: `translateY(${forestShift}px)` }}
        viewBox="0 0 1200 320"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
      >
        {/* Rolling Green Hills */}
        <polygon
          points="0,320 0,215 130,215 130,182 260,182 260,210 410,210 410,172 540,172 540,208 700,208 700,178 840,178 840,212 980,212 980,170 1120,170 1120,200 1200,200 1200,320"
          fill="#267326"
        />

        {/* Left Oak Tree */}
        <rect x="74" y="148" width="20" height="50" fill="#51351F" />
        <rect x="44" y="110" width="80" height="44" fill="#267326" />
        <rect x="56" y="92" width="56" height="24" fill="#55A630" />

        {/* Right Oak Tree */}
        <rect x="1086" y="138" width="20" height="52" fill="#51351F" />
        <rect x="1056" y="100" width="80" height="44" fill="#267326" />
        <rect x="1068" y="82" width="56" height="24" fill="#55A630" />
      </svg>

      {/* Layer 3: Foreground Grass, Water Pond, Dirt & Stone */}
      <svg
        className="mc-terrain-layer"
        viewBox="0 0 1200 320"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
      >
        {/* Water Pond */}
        <rect x="360" y="246" width="240" height="28" fill="#48BDF2" />
        <rect x="382" y="251" width="54" height="4" fill="#FFF0C2" opacity="0.7" />
        <rect x="478" y="258" width="66" height="4" fill="#FFF0C2" opacity="0.45" />

        {/* Dirt & Deep Soil Base */}
        <rect x="0" y="264" width="1200" height="34" fill="#8B5A2B" />
        <rect x="0" y="294" width="1200" height="26" fill="#51351F" />

        {/* Grass Top Turf */}
        <rect x="0" y="244" width="360" height="22" fill="#55A630" />
        <rect x="600" y="244" width="600" height="22" fill="#55A630" />
        <rect x="0" y="262" width="360" height="6" fill="#267326" />
        <rect x="600" y="262" width="600" height="6" fill="#267326" />

        {/* Stepped Grass Platforms */}
        <rect x="140" y="226" width="110" height="18" fill="#55A630" />
        <rect x="910" y="224" width="130" height="20" fill="#55A630" />
      </svg>
    </div>
  );
}

/**
 * Distinct Minecraft Block Icon for project categories.
 */
export function MinecraftBlockIcon({ type = "grass", size = 32 }) {
  const palettes = {
    emerald: { top: "#55A630", front: "#267326", speck: "#FFD500" },
    redstone: { top: "#C81919", front: "#51351F", speck: "#FFD500" },
    gold: { top: "#FFD500", front: "#8B5A2B", speck: "#FFF0C2" },
    oak: { top: "#8B5A2B", front: "#51351F", speck: "#FFD500" },
    grass: { top: "#55A630", front: "#8B5A2B", speck: "#267326" },
  };
  const p = palettes[type] || palettes.grass;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="1" y="1" width="14" height="14" fill={p.front} stroke="#000" strokeWidth="1" />
      <rect x="2" y="2" width="12" height="4" fill={p.top} />
      <rect x="4" y="8" width="3" height="3" fill={p.speck} />
      <rect x="9" y="10" width="3" height="2" fill={p.speck} />
    </svg>
  );
}
