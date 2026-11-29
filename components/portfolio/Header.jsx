"use client";

import React from "react";
import { PixelIcon } from "./PixelIcons";
import { playBlockClick, playHoverBlip } from "@/lib/retro-audio";

const SECTION_META = {
  home: { label: "SPAWN", icon: "grass" },
  projects: { label: "BUILDS", icon: "pickaxe" },
  profile: { label: "PLAYER", icon: "player" },
  inventory: { label: "INVENTORY", icon: "chest" },
  quests: { label: "QUESTS", icon: "scroll" },
  contact: { label: "PORTAL", icon: "portal" },
};

export default function Header({
  current,
  sections,
  onNavigate,
  light,
  onToggleTheme,
  sfxOn,
  onToggleSfx,
  me,
}) {
  return (
    <>
      <header className="mc-hud-header">
        <div className="mc-hud-inner">
          {/* Player Identity */}
          <button
            className="mc-logo-btn"
            onClick={() => {
              playBlockClick();
              onNavigate("home");
            }}
            onMouseEnter={playHoverBlip}
            aria-label="Go to Spawn Home"
          >
            <PixelIcon name="grass" size={24} />
            <div>
              <span className="mc-brand-name">{me.name}</span>
              <span className="mc-brand-role">{me.role}</span>
            </div>
          </button>

          {/* 6-Slot Game HUD Navigation */}
          <nav className="mc-hotbar-nav" aria-label="Game HUD Navigation">
            {sections.map((section) => {
              const meta = SECTION_META[section] || { label: section, icon: "grass" };
              return (
                <button
                  key={section}
                  className={`mc-hotbar-slot ${current === section ? "on" : ""}`}
                  onClick={() => {
                    playBlockClick();
                    onNavigate(section);
                  }}
                  onMouseEnter={playHoverBlip}
                  aria-current={current === section ? "page" : undefined}
                >
                  <PixelIcon name={meta.icon} size={14} />
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Socials, SFX & Day/Night Toggle */}
          <div className="mc-hud-actions">
            <div className="mc-soc-group" style={{ display: "flex", gap: "4px" }}>
              <a
                className="mc-hud-pill"
                href={me.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub"
              >
                GH
              </a>
              <a
                className="mc-hud-pill"
                href={me.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
              >
                IN
              </a>
              <a
                className="mc-hud-pill"
                href={me.x}
                target="_blank"
                rel="noopener noreferrer"
                title="X"
              >
                X
              </a>
            </div>

            <button
              className={`mc-hud-pill ${sfxOn ? "active-sfx" : ""}`}
              onClick={onToggleSfx}
              aria-label="Toggle 8-bit Sound Effects"
              title={sfxOn ? "Mute 8-bit SFX" : "Enable 8-bit SFX"}
            >
              <PixelIcon name={sfxOn ? "soundOn" : "soundOff"} size={14} />
              <span>{sfxOn ? "ON" : "SFX"}</span>
            </button>

            <button
              className="mc-hud-pill"
              onClick={() => {
                playBlockClick();
                onToggleTheme();
              }}
              aria-label="Toggle Day or Night Atmosphere"
              title={light ? "Switch to Night Sky" : "Switch to Day Sky"}
            >
              <PixelIcon name={light ? "sun" : "moon"} size={14} />
              <span>{light ? "DAY" : "NIGHT"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom 6-Slot Dock */}
      <nav className="mc-mobile-dock" aria-label="Mobile Navigation">
        {sections.map((section) => {
          const meta = SECTION_META[section] || { label: section, icon: "grass" };
          const isActive = current === section;
          return (
            <button
              key={section}
              className={`mc-dock-btn ${isActive ? "on" : ""}`}
              onClick={() => {
                playBlockClick();
                onNavigate(section);
              }}
              aria-current={isActive ? "page" : undefined}
            >
              <PixelIcon name={meta.icon} size={16} />
              <span>{meta.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
