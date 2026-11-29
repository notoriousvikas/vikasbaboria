"use client";

import React, { useState } from "react";
import { MinecraftAvatar, MinecraftWorldBackdrop } from "./MinecraftDecorations";
import { PixelIcon } from "./PixelIcons";
import { playBlockClick } from "@/lib/retro-audio";

export default function HomeSection({ active, me, projects, onNavigate }) {
  const [scrollY, setScrollY] = useState(0);

  return (
    <section
      className={active ? "on" : ""}
      id="home"
      onScroll={(e) => setScrollY(e.currentTarget.scrollTop)}
    >
      <div className="mc-spawn-world">
        <MinecraftWorldBackdrop scrollY={scrollY} />

        <div className="mc-spawn-foreground">
          {/* Top World Coordinate Marker */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
            <span className="mc-kicker-tag" style={{ marginBottom: 0 }}>
              OVERWORLD SPAWN • X: 2026 Y: 64 Z: 01
            </span>
            <span className="mc-kicker-tag" style={{ marginBottom: 0, color: "#FFF0C2" }}>
              {me.hindiName} • {me.hindiRole}
            </span>
          </div>

          {/* Main Spawn Composition: Identity on Left, Character Standing in World on Right */}
          <div className="mc-spawn-main">
            <div>
              <h1 className="mc-hero-name">
                {me.short[0]} <span className="accent">{me.short[1]}</span>
              </h1>

              <div className="mc-hero-role">
                <PixelIcon name="sword" size={16} />
                <span>{me.role}</span>
              </div>

              <p className="mc-hero-intro">
                {me.bio}
              </p>

              <div className="mc-hero-ctas">
                <button
                  type="button"
                  className="mc-btn"
                  onClick={() => {
                    playBlockClick();
                    onNavigate("projects");
                  }}
                >
                  <PixelIcon name="pickaxe" size={16} />
                  <span>Explore My World ({projects.length})</span>
                </button>
                <button
                  type="button"
                  className="mc-btn secondary"
                  onClick={() => {
                    playBlockClick();
                    onNavigate("contact");
                  }}
                >
                  <PixelIcon name="portal" size={16} />
                  <span>Contact Me</span>
                </button>
              </div>
            </div>

            {/* Custom Pixel-Art Character standing on the grass terrain */}
            <div className="mc-world-character-spot">
              <div className="mc-character-speech">READY TO SHIP</div>
              <MinecraftAvatar size={156} />
            </div>
          </div>
        </div>

        {/* Bottom Terrain Status Strip */}
        <div className="mc-terrain-footer-bar">
          <span>DEKHO MAGAR PYAAR SE</span>
          <span>HORN OK PLEASE</span>
          <span>ZERO BUGS ALLOWED</span>
        </div>
      </div>
    </section>
  );
}
