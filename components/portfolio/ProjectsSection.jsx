"use client";

import React, { useState } from "react";
import { MinecraftBlockIcon } from "./MinecraftDecorations";
import { PixelIcon } from "./PixelIcons";
import { playBlockClick, playChestOpen, playHoverBlip } from "@/lib/retro-audio";

export default function ProjectsSection({ active, projects, github }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const currentProject = projects[selectedIndex] || projects[0];
  const gallery = currentProject.gallery && currentProject.gallery.length > 0 ? currentProject.gallery : [];
  const activeImage = gallery[galleryIndex] || currentProject.img || null;

  const selectBuild = (idx) => {
    playChestOpen();
    setSelectedIndex(idx);
    setGalleryIndex(0);
  };

  return (
    <section className={active ? "on" : ""} id="projects">
      <div className="mc-section-header">
        <div>
          <h2 className="mc-section-title">MY BUILDS</h2>
        </div>
        <span className="mc-section-sub">SELECT A STRUCTURE TO INSPECT</span>
      </div>

      <div className="mc-builds-wrap">
        {/* Featured Build Diorama */}
        <div className="mc-build-diorama">
          <div className={`mc-diorama-bar ${currentProject.blockType || ""}`}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
              <MinecraftBlockIcon type={currentProject.blockType} size={18} />
              <span>BIOME: {currentProject.biome || "OVERWORLD"}</span>
            </span>
            <span className="mc-pill">{currentProject.status || "COMPLETED"}</span>
          </div>

          <div className="mc-diorama-body">
            <div className="mc-diorama-media">
              {activeImage ? (
                <img src={activeImage} alt={`${currentProject.title} screenshot`} />
              ) : (
                <div
                  style={{
                    aspectRatio: "16 / 10",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    background: "radial-gradient(circle at 50% 45%, #174a68 0%, #071722 72%)",
                    color: "#fff",
                  }}
                >
                  <span style={{ fontFamily: "var(--font-pixel)", color: "var(--gold)", fontSize: "9px" }}>
                    YOUR CAMPUS, YOUR MARKETPLACE
                  </span>
                  <span style={{ fontFamily: "var(--font-pixel)", fontSize: "26px" }}>CAMPUX</span>
                </div>
              )}

              {gallery.length > 1 && (
                <div className="mc-gallery-thumbs">
                  {gallery.map((src, idx) => (
                    <button
                      key={src}
                      type="button"
                      className={`mc-thumb-btn ${galleryIndex === idx ? "on" : ""}`}
                      onClick={() => {
                        playBlockClick();
                        setGalleryIndex(idx);
                      }}
                      aria-label={`View screenshot ${idx + 1}`}
                    >
                      <img src={src} alt={`${currentProject.title} thumbnail ${idx + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div>
                <h3 style={{ fontFamily: "var(--font-pixel)", fontSize: "15px", lineHeight: 1.4, color: "var(--gold)" }}>
                  {currentProject.title}
                </h3>
              </div>

              <p style={{ fontSize: "14.5px", lineHeight: 1.6, color: "var(--muted)" }}>
                {currentProject.desc}
              </p>

              {currentProject.features && currentProject.features.length > 0 && (
                <ul style={{ paddingLeft: "18px", display: "grid", gap: "6px", fontSize: "13.5px", lineHeight: 1.45 }}>
                  {currentProject.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              )}

              <div className="mc-tags-wrap">
                {currentProject.tags.map((tag) => (
                  <span key={tag} className="mc-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "4px" }}>
                {currentProject.live && (
                  <a className="mc-btn" href={currentProject.live} target="_blank" rel="noopener noreferrer">
                    Live Demo
                  </a>
                )}
                {currentProject.code && (
                  <a className="mc-btn secondary" href={currentProject.code} target="_blank" rel="noopener noreferrer">
                    GitHub Repo
                  </a>
                )}
                <a className="mc-btn secondary" href={github} target="_blank" rel="noopener noreferrer">
                  All Repos
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Build Selector Strip */}
        <div className="mc-build-selector-grid" role="tablist" aria-label="Select project build">
          {projects.map((project, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={project.id || project.title}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`mc-build-slot-card ${isSelected ? "active" : ""}`}
                onClick={() => selectBuild(idx)}
                onMouseEnter={playHoverBlip}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <MinecraftBlockIcon type={project.blockType} size={24} />
                  <span className="mc-pill">{project.status || "COMPLETED"}</span>
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-pixel)", fontSize: "11px", lineHeight: 1.35 }}>
                    {project.title.split("—")[0].trim()}
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--muted)", marginTop: "4px" }}>
                    {project.biome}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
