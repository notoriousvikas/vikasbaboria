"use client";

import React from "react";
import { MinecraftAvatar } from "./MinecraftDecorations";
import { PixelIcon } from "./PixelIcons";

export default function ProfileSection({ active, me }) {
  return (
    <section className={active ? "on" : ""} id="profile">
      <div className="mc-section-header">
        <h2 className="mc-section-title">PLAYER PROFILE</h2>
        <span className="mc-section-sub">RPG CHARACTER SHEET</span>
      </div>

      <div className="mc-rpg-grid">
        {/* Left: Avatar & Core RPG Attributes */}
        <div className="mc-rpg-panel">
          <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
            <div style={{ background: "var(--panel-elevated)", border: "3px solid #000", padding: "10px" }}>
              <MinecraftAvatar size={84} />
            </div>
            <div>
              <span className="mc-pill">ALL INDIA PERMIT</span>
              <h3 style={{ fontFamily: "var(--font-pixel)", fontSize: "16px", marginTop: "8px", color: "var(--gold)" }}>
                {me.name}
              </h3>
              <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "4px" }}>
                {me.hindiName} • {me.hindiRole}
              </p>
            </div>
          </div>

          <div style={{ display: "grid", gap: "8px" }}>
            <div className="mc-rpg-row">
              <span className="mc-rpg-key">PLAYER</span>
              <span>{me.name}</span>
            </div>
            <div className="mc-rpg-row">
              <span className="mc-rpg-key">CLASS</span>
              <span>{me.role}</span>
            </div>
            <div className="mc-rpg-row">
              <span className="mc-rpg-key">SPECIALIZATION</span>
              <span>{me.specialization}</span>
            </div>
            <div className="mc-rpg-row">
              <span className="mc-rpg-key">CURRENT QUEST</span>
              <span>{me.currentQuest}</span>
            </div>
          </div>
        </div>

        {/* Right: Bio, Interests & Factual Stats */}
        <div className="mc-rpg-panel">
          <div>
            <span className="mc-pill" style={{ marginBottom: "10px" }}>
              DEVELOPER LORE
            </span>
            <p style={{ fontSize: "15px", lineHeight: 1.65, marginTop: "8px" }}>{me.bio}</p>
            {me.hindiBio && (
              <p
                style={{
                  marginTop: "12px",
                  padding: "10px 12px",
                  background: "var(--panel-elevated)",
                  border: "2px solid #000",
                  fontSize: "13.5px",
                  lineHeight: 1.5,
                  color: "var(--muted)",
                }}
              >
                {me.hindiBio}
              </p>
            )}
          </div>

          <div>
            <div style={{ fontFamily: "var(--font-pixel)", fontSize: "9px", color: "var(--gold)", marginBottom: "8px" }}>
              DEVELOPMENT INTERESTS
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "8px" }}>
              {me.interests?.map((interest) => (
                <div
                  key={interest}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 10px",
                    background: "var(--panel-elevated)",
                    border: "2px solid #000",
                    fontSize: "13px",
                  }}
                >
                  <PixelIcon name="emerald" size={14} />
                  <span>{interest}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
