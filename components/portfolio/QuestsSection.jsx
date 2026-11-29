"use client";

import React, { useEffect, useState } from "react";
import { PixelIcon } from "./PixelIcons";

export default function QuestsSection({ active, quests, me }) {
  const [ghData, setGhData] = useState(null);

  useEffect(() => {
    if (!me.githubUsername) return;
    let cancelled = false;
    fetch(`https://api.github.com/users/${me.githubUsername}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.public_repos === "number") {
          setGhData(data);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [me.githubUsername]);

  return (
    <section className={active ? "on" : ""} id="quests">
      <div className="mc-section-header">
        <h2 className="mc-section-title">QUEST LOG</h2>
        <span className="mc-section-sub">MILESTONES &amp; GITHUB WORLD</span>
      </div>

      <div className="mc-quests-wrap">
        {/* Left: Quest Book Entries */}
        <div className="mc-quest-list">
          {quests.map((quest) => (
            <article key={quest.id} className="mc-quest-card">
              <div
                style={{
                  background: "var(--panel-elevated)",
                  border: "2px solid #000",
                  padding: "8px",
                  flexShrink: 0,
                }}
              >
                <PixelIcon name={quest.icon} size={24} />
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "6px" }}>
                  <h3 style={{ fontFamily: "var(--font-pixel)", fontSize: "11px", color: "var(--gold)", lineHeight: 1.4 }}>
                    {quest.title}
                  </h3>
                  <span className="mc-pill" style={{ background: "var(--grass)", color: "#000" }}>
                    {quest.status}
                  </span>
                </div>
                <p style={{ fontSize: "14px", lineHeight: 1.55, color: "var(--muted)" }}>
                  {quest.summary}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Right: Live GitHub Achievement World */}
        <aside className="mc-rpg-panel">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <PixelIcon name="trophy" size={24} />
            <div>
              <div style={{ fontFamily: "var(--font-pixel)", fontSize: "11px", color: "var(--gold)" }}>
                GITHUB WORLD
              </div>
              <div style={{ fontSize: "13px", color: "var(--muted)" }}>
                @{me.githubUsername}
              </div>
            </div>
          </div>

          {ghData ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div className="mc-rpg-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: "6px" }}>
                <span className="mc-rpg-key">PUBLIC REPOS</span>
                <span style={{ fontFamily: "var(--font-pixel)", fontSize: "18px", color: "var(--grass)" }}>
                  {ghData.public_repos}
                </span>
              </div>
              <div className="mc-rpg-row" style={{ flexDirection: "column", alignItems: "flex-start", gap: "6px" }}>
                <span className="mc-rpg-key">FOLLOWERS</span>
                <span style={{ fontFamily: "var(--font-pixel)", fontSize: "18px", color: "var(--sky-accent)" }}>
                  {ghData.followers}
                </span>
              </div>
            </div>
          ) : (
            <div className="mc-rpg-row">
              <span>Live GitHub profile metrics &amp; repositories</span>
            </div>
          )}

          <p style={{ fontSize: "13.5px", lineHeight: 1.55, color: "var(--muted)" }}>
            Explore public repositories, commit history, and active full-stack builds on GitHub.
          </p>

          <a className="mc-btn" href={me.github} target="_blank" rel="noopener noreferrer" style={{ width: "100%" }}>
            Open GitHub Profile
          </a>
        </aside>
      </div>
    </section>
  );
}
