import React from "react";

/**
 * Crisp 16x16 Pixel-Art SVG Icons (Zero Emojis)
 * Used across HUD navigation, Inventory slots, Quests, and Controls.
 */
export function PixelIcon({ name, size = 20, className = "" }) {
  const icons = {
    grass: (
      <>
        <rect x="1" y="1" width="14" height="14" fill="#8B5A2B" stroke="#000" strokeWidth="1" />
        <rect x="2" y="2" width="12" height="4" fill="#55A630" />
        <rect x="2" y="5" width="4" height="2" fill="#267326" />
        <rect x="9" y="5" width="3" height="2" fill="#267326" />
        <rect x="4" y="9" width="2" height="2" fill="#51351F" />
        <rect x="10" y="11" width="2" height="2" fill="#51351F" />
      </>
    ),
    pickaxe: (
      <>
        <rect x="3" y="2" width="8" height="2" fill="#48BDF2" />
        <rect x="9" y="4" width="3" height="2" fill="#48BDF2" />
        <rect x="11" y="6" width="2" height="4" fill="#48BDF2" />
        <rect x="8" y="6" width="2" height="2" fill="#8B5A2B" />
        <rect x="6" y="8" width="2" height="2" fill="#8B5A2B" />
        <rect x="4" y="10" width="2" height="2" fill="#8B5A2B" />
        <rect x="2" y="12" width="2" height="2" fill="#51351F" />
      </>
    ),
    player: (
      <>
        <rect x="4" y="2" width="8" height="6" fill="#D99B72" stroke="#000" strokeWidth="1" />
        <rect x="4" y="2" width="8" height="2" fill="#2A1B12" />
        <rect x="5" y="5" width="2" height="1" fill="#10265C" />
        <rect x="9" y="5" width="2" height="1" fill="#10265C" />
        <rect x="3" y="8" width="10" height="6" fill="#48BDF2" stroke="#000" strokeWidth="1" />
        <rect x="6" y="9" width="4" height="2" fill="#FFD500" />
      </>
    ),
    chest: (
      <>
        <rect x="2" y="3" width="12" height="10" fill="#8B5A2B" stroke="#000" strokeWidth="1" />
        <rect x="2" y="6" width="12" height="2" fill="#1A1D24" />
        <rect x="7" y="5" width="2" height="4" fill="#FFD500" />
      </>
    ),
    scroll: (
      <>
        <rect x="3" y="2" width="10" height="12" fill="#FFF0C2" stroke="#000" strokeWidth="1" />
        <rect x="5" y="5" width="6" height="1.5" fill="#51351F" />
        <rect x="5" y="8" width="6" height="1.5" fill="#51351F" />
        <rect x="5" y="11" width="4" height="1.5" fill="#C81919" />
      </>
    ),
    portal: (
      <>
        <rect x="2" y="1" width="12" height="14" fill="#1E162B" stroke="#000" strokeWidth="1" />
        <rect x="4" y="3" width="8" height="10" fill="#7C3AED" />
        <rect x="6" y="5" width="4" height="6" fill="#48BDF2" />
      </>
    ),
    sun: (
      <>
        <rect x="5" y="5" width="6" height="6" fill="#FFD500" stroke="#000" strokeWidth="1" />
        <rect x="7" y="1" width="2" height="2" fill="#FFD500" />
        <rect x="7" y="13" width="2" height="2" fill="#FFD500" />
        <rect x="1" y="7" width="2" height="2" fill="#FFD500" />
        <rect x="13" y="7" width="2" height="2" fill="#FFD500" />
      </>
    ),
    moon: (
      <>
        <rect x="4" y="3" width="8" height="10" fill="#FFF0C2" stroke="#000" strokeWidth="1" />
        <rect x="8" y="4" width="4" height="8" fill="#0B132B" />
      </>
    ),
    soundOn: (
      <>
        <rect x="2" y="6" width="3" height="4" fill="#FFF0C2" />
        <polygon points="5,6 9,3 9,13 5,10" fill="#FFD500" />
        <rect x="11" y="5" width="1.5" height="6" fill="#55A630" />
        <rect x="13.5" y="3" width="1.5" height="10" fill="#55A630" />
      </>
    ),
    soundOff: (
      <>
        <rect x="2" y="6" width="3" height="4" fill="#9CA3AF" />
        <polygon points="5,6 9,3 9,13 5,10" fill="#6B7280" />
        <rect x="11" y="5" width="2" height="2" fill="#C81919" />
        <rect x="13" y="7" width="2" height="2" fill="#C81919" />
        <rect x="11" y="9" width="2" height="2" fill="#C81919" />
      </>
    ),
    book: (
      <>
        <rect x="3" y="2" width="10" height="12" fill="#8B5A2B" stroke="#000" strokeWidth="1" />
        <rect x="5" y="4" width="6" height="8" fill="#FFD500" />
        <rect x="6" y="6" width="4" height="2" fill="#C81919" />
      </>
    ),
    crystal: (
      <>
        <polygon points="8,1 14,6 8,15 2,6" fill="#48BDF2" stroke="#000" strokeWidth="1" />
        <polygon points="8,3 11,6 8,12 5,6" fill="#FFF0C2" opacity="0.7" />
      </>
    ),
    obsidian: (
      <>
        <rect x="2" y="2" width="12" height="12" fill="#1E162B" stroke="#000" strokeWidth="1" />
        <rect x="4" y="4" width="3" height="3" fill="#4C1D95" />
        <rect x="9" y="8" width="3" height="3" fill="#4C1D95" />
      </>
    ),
    emerald: (
      <>
        <polygon points="8,2 13,5 13,11 8,14 3,11 3,5" fill="#55A630" stroke="#000" strokeWidth="1" />
        <rect x="6" y="5" width="4" height="5" fill="#9AE66E" />
      </>
    ),
    redstone: (
      <>
        <rect x="2" y="2" width="12" height="12" fill="#51351F" stroke="#000" strokeWidth="1" />
        <rect x="4" y="4" width="3" height="3" fill="#C81919" />
        <rect x="9" y="5" width="3" height="3" fill="#EF4444" />
        <rect x="5" y="9" width="4" height="3" fill="#C81919" />
      </>
    ),
    iron: (
      <>
        <polygon points="4,5 12,5 14,11 2,11" fill="#D1D5DB" stroke="#000" strokeWidth="1" />
        <rect x="5" y="6" width="6" height="2" fill="#FFFFFF" />
      </>
    ),
    gold: (
      <>
        <polygon points="4,5 12,5 14,11 2,11" fill="#FFD500" stroke="#000" strokeWidth="1" />
        <rect x="5" y="6" width="6" height="2" fill="#FFF0C2" />
      </>
    ),
    compass: (
      <>
        <circle cx="8" cy="8" r="6" fill="#9CA3AF" stroke="#000" strokeWidth="1" />
        <circle cx="8" cy="8" r="4" fill="#1A1D24" />
        <rect x="7" y="4" width="2" height="4" fill="#C81919" />
        <rect x="7" y="8" width="2" height="3" fill="#FFF0C2" />
      </>
    ),
    sword: (
      <>
        <rect x="11" y="2" width="3" height="3" fill="#48BDF2" />
        <rect x="9" y="4" width="3" height="3" fill="#48BDF2" />
        <rect x="7" y="6" width="3" height="3" fill="#48BDF2" />
        <rect x="4" y="8" width="4" height="2" fill="#FFD500" />
        <rect x="3" y="11" width="2" height="3" fill="#8B5A2B" />
      </>
    ),
    trophy: (
      <>
        <rect x="4" y="2" width="8" height="6" fill="#FFD500" stroke="#000" strokeWidth="1" />
        <rect x="7" y="8" width="2" height="3" fill="#FFD500" />
        <rect x="5" y="11" width="6" height="2" fill="#8B5A2B" stroke="#000" strokeWidth="1" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {icons[name] || icons.grass}
    </svg>
  );
}
