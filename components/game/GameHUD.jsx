"use client";

import React, { useRef, useState } from "react";
import { PixelIcon } from "@/components/portfolio/PixelIcons";
import { COLLECTIBLES, LOCATIONS } from "@/data/world";
import { playBlockClick } from "@/lib/retro-audio";

export default function GameHUD({
  me,
  coords,
  nearby,
  xp,
  collectedCount,
  discoveredCount,
  toastMsg,
  sfxOn,
  isNight,
  showTutorial,
  onToggleSfx,
  onToggleTheme,
  onToggleTutorial,
  onPause,
  onInteract,
  onTeleport,
  mobileInputRef,
}) {
  const joyRef = useRef(null);
  const [joyKnob, setJoyKnob] = useState({ x: 0, y: 0 });

  const handleJoyMove = (clientX, clientY) => {
    const el = joyRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width / 2 - 14;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    setJoyKnob({ x: dx, y: dy });
    if (mobileInputRef?.current) {
      mobileInputRef.current.moveX = dx / maxR;
      mobileInputRef.current.moveY = -dy / maxR;
    }
  };

  const resetJoy = () => {
    setJoyKnob({ x: 0, y: 0 });
    if (mobileInputRef?.current) {
      mobileInputRef.current.moveX = 0;
      mobileInputRef.current.moveY = 0;
    }
  };

  // Map world [-46..46] -> minimap [0..100]
  const mapX = Math.max(4, Math.min(96, ((coords.x + 46) / 92) * 100));
  const mapY = Math.max(4, Math.min(96, ((coords.z + 46) / 92) * 100));

  return (
    <div className="game-hud-overlay" aria-label="Game Heads Up Display">
      {/* Top Bar */}
      <div className="hud-top-row">
        {/* Top Left: Player, XP, Collectibles & Coords */}
        <div className="hud-panel hud-top-left">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <PixelIcon name="player" size={18} />
            <span className="hud-player-name">{me.name}</span>
            <span className="mc-pill" style={{ background: "#55A630", fontSize: "7px" }}>
              XP: {xp}
            </span>
          </div>
          <div className="hud-meta-line">
            <span>LOC: {nearby ? nearby.shortName : "Overworld"}</span>
            <span>•</span>
            <span>XYZ: {coords.x}/{coords.y}/{coords.z}</span>
          </div>
          <div className="hud-diamond-line">
            <PixelIcon name="crystal" size={14} />
            <span>ITEMS: {collectedCount}/{COLLECTIBLES.length}</span>
            <span>•</span>
            <span>AREAS: {discoveredCount}/{LOCATIONS.length}</span>
          </div>
        </div>

        {/* Top Right: Minimap + Controls */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", pointerEvents: "auto" }}>
          <div className="hud-top-right">
            <button
              type="button"
              className={`hud-btn ${sfxOn ? "active" : ""}`}
              onClick={onToggleSfx}
              title="Toggle Sound Effects"
            >
              <PixelIcon name={sfxOn ? "soundOn" : "soundOff"} size={14} />
              <span>{sfxOn ? "SFX ON" : "SFX"}</span>
            </button>

            <button
              type="button"
              className="hud-btn"
              onClick={() => {
                playBlockClick();
                onToggleTheme();
              }}
              title="Toggle Day/Night"
            >
              <PixelIcon name={isNight ? "moon" : "sun"} size={14} />
              <span>{isNight ? "NIGHT" : "DAY"}</span>
            </button>

            <button
              type="button"
              className={`hud-btn ${showTutorial ? "active" : ""}`}
              onClick={() => {
                playBlockClick();
                onToggleTutorial();
              }}
              title="Controls Guide"
            >
              <span>?</span>
            </button>

            <button
              type="button"
              className="hud-btn"
              onClick={() => {
                playBlockClick();
                onPause();
              }}
              title="Pause Game (ESC)"
            >
              <span>PAUSE</span>
            </button>
          </div>

          {/* Live Minimap */}
          <div className="hud-minimap" aria-label="World Minimap">
            <svg viewBox="0 0 100 100" width="84" height="84">
              <rect x="0" y="0" width="100" height="100" fill="#182235" />
              <rect x="0" y="56" width="100" height="10" fill="#0ea5e9" opacity="0.55" />
              {LOCATIONS.map((loc) => (
                <circle
                  key={loc.id}
                  cx={((loc.x + 46) / 92) * 100}
                  cy={((loc.z + 46) / 92) * 100}
                  r="3.2"
                  fill={loc.color}
                />
              ))}
              <circle cx={mapX} cy={mapY} r="4" fill="#FFFFFF" stroke="#000" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      </div>

      {/* Discovery / Collectible Toast */}
      {toastMsg && (
        <div className="hud-toast-banner">
          <PixelIcon name="trophy" size={16} />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Docked Controls Guide */}
      {showTutorial && (
        <div className="hud-tutorial-box">
          <div className="hud-tutorial-head">
            <span>CONTROLS GUIDE</span>
            <button type="button" className="hud-close-mini" onClick={onToggleTutorial}>
              X
            </button>
          </div>
          <div className="hud-tutorial-grid">
            <span>WASD / Arrows: Move</span>
            <span>Shift: Sprint</span>
            <span>Space: Jump</span>
            <span>Drag Mouse: Camera</span>
            <span>Scroll: Zoom Camera</span>
            <span>E: Interact / ESC: Pause</span>
          </div>
        </div>
      )}

      {/* Contextual Interaction Prompt */}
      {nearby && (
        <button
          type="button"
          className="hud-interact-prompt"
          onClick={() => {
            playBlockClick();
            onInteract(nearby);
          }}
        >
          <PixelIcon name="pickaxe" size={16} />
          <span>{nearby.prompt}</span>
        </button>
      )}

      {/* Mobile Virtual Controls */}
      <div className="hud-mobile-controls">
        <div
          ref={joyRef}
          className="hud-joystick"
          onTouchStart={(e) => handleJoyMove(e.touches[0].clientX, e.touches[0].clientY)}
          onTouchMove={(e) => handleJoyMove(e.touches[0].clientX, e.touches[0].clientY)}
          onTouchEnd={resetJoy}
        >
          <div
            className="hud-joystick-knob"
            style={{ transform: `translate(${joyKnob.x}px, ${joyKnob.y}px)` }}
          />
        </div>

        <div className="hud-mobile-actions">
          {nearby && (
            <button
              type="button"
              className="hud-mob-btn interact"
              onClick={() => {
                if (mobileInputRef?.current) mobileInputRef.current.interact = true;
              }}
            >
              E
            </button>
          )}
          <button
            type="button"
            className="hud-mob-btn"
            onTouchStart={() => {
              if (mobileInputRef?.current) mobileInputRef.current.jump = true;
            }}
            onClick={() => {
              if (mobileInputRef?.current) mobileInputRef.current.jump = true;
            }}
          >
            JUMP
          </button>
        </div>
      </div>

      {/* Bottom Hotbar (Fast Travel) */}
      <div className="hud-bottom-bar">
        <div className="hud-hotbar" role="navigation" aria-label="Fast Travel Hotbar">
          {LOCATIONS.map((loc, idx) => (
            <button
              key={loc.id}
              type="button"
              className={`hud-hotbar-slot ${nearby?.id === loc.id ? "active" : ""}`}
              onClick={() => {
                playBlockClick();
                onTeleport(loc);
              }}
              title={`Fast travel to ${loc.name}`}
            >
              <span className="hud-slot-idx">{idx + 1}</span>
              <span className="hud-slot-label">{loc.shortName}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
