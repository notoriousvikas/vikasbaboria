"use client";

import React, { useEffect, useState } from "react";
import { PixelIcon } from "@/components/portfolio/PixelIcons";
import { playBlockClick, playPortalWhoosh } from "@/lib/retro-audio";

export default function PortfolioModals({
  activeModal,
  onClose,
  me,
  projects,
  inventoryCategories,
  quests,
}) {
  const [selectedSkill, setSelectedSkill] = useState(
    inventoryCategories[0]?.items[0] || null
  );
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [ghData, setGhData] = useState(null);

  // Contact form state
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setGalleryIdx(0);
  }, [activeModal]);

  useEffect(() => {
    if (activeModal?.type !== "quests" || ghData || !me.githubUsername) return;
    fetch(`https://api.github.com/users/${me.githubUsername}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === "number") setGhData(data);
      })
      .catch(() => {});
  }, [activeModal, ghData, me.githubUsername]);

  if (!activeModal) return null;

  async function submitContact(event) {
    event.preventDefault();
    setSending(true);
    setError("");
    const form = event.currentTarget;
    const values = new FormData(form);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.get("n"),
          email: values.get("e"),
          message: values.get("m"),
          website: values.get("website"),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Message could not be sent.");
      playPortalWhoosh();
      setSent(true);
      form.reset();
    } catch (err) {
      setError(err.message || "Message could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  const project =
    activeModal.type === "project"
      ? projects.find((p) => p.id === activeModal.projectId)
      : null;

  return (
    <div
      className="game-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="game-modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="game-modal-header">
          <span className="game-modal-title">{activeModal.name}</span>
          <button
            type="button"
            className="hud-btn"
            onClick={() => {
              playBlockClick();
              onClose();
            }}
          >
            CLOSE [ESC]
          </button>
        </div>

        <div className="game-modal-body">
          {/* 1. ABOUT ME (SPAWN VILLAGE) */}
          {activeModal.type === "about" && (
            <div style={{ display: "grid", gap: "16px" }}>
              <div className="modal-grid-2">
                <div className="modal-box">
                  <span className="mc-pill">PLAYER PROFILE</span>
                  <h2 style={{ fontFamily: "var(--font-pixel)", fontSize: "16px", color: "var(--heading-accent)", marginTop: "10px" }}>
                    {me.name}
                  </h2>
                  <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "4px" }}>
                    {me.role} • {me.hindiName}
                  </p>
                  <p style={{ fontSize: "14.5px", lineHeight: 1.6, marginTop: "12px" }}>
                    {me.bio}
                  </p>
                </div>

                <div className="modal-box" style={{ display: "grid", gap: "8px" }}>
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
                  <div style={{ marginTop: "6px" }}>
                    <div className="mc-rpg-key" style={{ marginBottom: "6px" }}>INTERESTS</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {me.interests?.map((item) => (
                        <span key={item} className="mc-tag">{item}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. PROJECT BUILDING */}
          {activeModal.type === "project" && project && (
            <div style={{ display: "grid", gap: "16px" }}>
              <div className="modal-grid-2">
                <div>
                  {(project.gallery?.length > 0 || project.img) ? (
                    <div className="mc-diorama-media">
                      <img
                        src={(project.gallery && project.gallery[galleryIdx]) || project.img}
                        alt={`${project.title} screenshot`}
                      />
                      {project.gallery && project.gallery.length > 1 && (
                        <div className="mc-gallery-thumbs">
                          {project.gallery.map((src, i) => (
                            <button
                              key={src}
                              type="button"
                              className={`mc-thumb-btn ${galleryIdx === i ? "on" : ""}`}
                              onClick={() => setGalleryIdx(i)}
                            >
                              <img src={src} alt={`Thumbnail ${i + 1}`} />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="modal-box" style={{ textAlign: "center", padding: "40px 20px" }}>
                      <div style={{ fontFamily: "var(--font-pixel)", color: "var(--gold)", fontSize: "16px" }}>
                        CAMPUX
                      </div>
                      <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "8px" }}>
                        Your Campus, Your Marketplace
                      </p>
                    </div>
                  )}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span className="mc-pill" style={{ alignSelf: "flex-start" }}>{project.status}</span>
                  <h2 style={{ fontFamily: "var(--font-pixel)", fontSize: "14px", color: "var(--heading-accent)", lineHeight: 1.4 }}>
                    {project.title}
                  </h2>
                  <p style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--muted)" }}>
                    {project.desc}
                  </p>
                  {project.features && (
                    <ul style={{ paddingLeft: "18px", display: "grid", gap: "5px", fontSize: "13px" }}>
                      {project.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  )}
                  <div className="mc-tags-wrap">
                    {project.tags.map((t) => (
                      <span key={t} className="mc-tag">{t}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "6px" }}>
                    {project.live && (
                      <a className="mc-btn" href={project.live} target="_blank" rel="noopener noreferrer">
                        Live Demo
                      </a>
                    )}
                    {project.code && (
                      <a className="mc-btn secondary" href={project.code} target="_blank" rel="noopener noreferrer">
                        GitHub Repo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. INVENTORY HOUSE (SKILLS) */}
          {activeModal.type === "inventory" && (
            <div className="mc-inventory-wrap">
              <div className="mc-inv-categories">
                {inventoryCategories.map((cat) => (
                  <div key={cat.id} className="mc-inv-cat-box">
                    <div className="mc-inv-cat-title">{cat.label}</div>
                    <div className="mc-inv-slots">
                      {cat.items.map((item) => (
                        <button
                          key={item.name}
                          type="button"
                          className={`mc-inv-slot ${selectedSkill?.name === item.name ? "selected" : ""}`}
                          onMouseEnter={() => setSelectedSkill(item)}
                          onClick={() => {
                            playBlockClick();
                            setSelectedSkill(item);
                          }}
                        >
                          <PixelIcon name={item.icon} size={24} />
                          <span style={{ fontFamily: "var(--font-pixel)", fontSize: "7.5px", lineHeight: 1.3 }}>
                            {item.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mc-inv-tooltip">
                {selectedSkill && (
                  <>
                    <div style={{ fontFamily: "var(--font-pixel)", fontSize: "12px", color: "var(--gold)" }}>
                      {selectedSkill.name}
                    </div>
                    <div style={{ fontFamily: "var(--font-pixel)", fontSize: "8px", color: "var(--sky-accent)", margin: "6px 0 10px" }}>
                      {selectedSkill.category}
                    </div>
                    <p style={{ fontSize: "13.5px", lineHeight: 1.55 }}>{selectedSkill.desc}</p>
                  </>
                )}
              </div>
            </div>
          )}

          {/* 4. QUEST BOARD */}
          {activeModal.type === "quests" && (
            <div className="mc-quests-wrap">
              <div className="mc-quest-list">
                {quests.map((q) => (
                  <div key={q.id} className="mc-quest-card">
                    <PixelIcon name={q.icon} size={22} />
                    <div>
                      <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap", marginBottom: "4px" }}>
                        <span style={{ fontFamily: "var(--font-pixel)", fontSize: "10px", color: "var(--heading-accent)" }}>
                          {q.title}
                        </span>
                        <span className="mc-pill" style={{ background: "var(--grass)" }}>{q.status}</span>
                      </div>
                      <p style={{ fontSize: "13.5px", lineHeight: 1.5, color: "var(--muted)" }}>{q.summary}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="modal-box" style={{ display: "grid", gap: "12px" }}>
                <div style={{ fontFamily: "var(--font-pixel)", fontSize: "11px", color: "var(--heading-accent)" }}>
                  GITHUB: @{me.githubUsername}
                </div>
                {ghData && (
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                    <div className="mc-rpg-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                      <span className="mc-rpg-key">REPOS</span>
                      <span style={{ fontFamily: "var(--font-pixel)", fontSize: "16px", color: "var(--grass)" }}>
                        {ghData.public_repos}
                      </span>
                    </div>
                    <div className="mc-rpg-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                      <span className="mc-rpg-key">FOLLOWERS</span>
                      <span style={{ fontFamily: "var(--font-pixel)", fontSize: "16px", color: "var(--sky-accent)" }}>
                        {ghData.followers}
                      </span>
                    </div>
                  </div>
                )}
                <a className="mc-btn" href={me.github} target="_blank" rel="noopener noreferrer">
                  Open GitHub Profile
                </a>
              </div>
            </div>
          )}

          {/* 5. SECRET DEVELOPER CAVE */}
          {activeModal.type === "secret" && (
            <div className="modal-box" style={{ display: "grid", gap: "12px", textAlign: "center", padding: "28px" }}>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <PixelIcon name="crystal" size={36} />
              </div>
              <h2 style={{ fontFamily: "var(--font-pixel)", fontSize: "14px", color: "var(--heading-accent)" }}>
                SECRET DEVELOPER LAB DISCOVERED
              </h2>
              <p style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--muted)", maxWidth: "560px", margin: "0 auto" }}>
                You explored beyond the river and found the hidden crystal lab! This world was engineered with
                Three.js, custom skeletal animation, instanced terrain, and camera collision physics.
              </p>
            </div>
          )}

          {/* 6. NETHER PORTAL (CONTACT) */}
          {activeModal.type === "contact" && (
            <div className="mc-portal-layout">
              <div className="mc-obsidian-arch">
                <div className="mc-portal-swirl">
                  <div style={{ fontFamily: "var(--font-pixel)", fontSize: "9px", color: "var(--sky-accent)", marginBottom: "8px" }}>
                    DIRECT EMAIL
                  </div>
                  <a href={`mailto:${me.email}`} style={{ fontFamily: "var(--font-pixel)", fontSize: "12px", color: "var(--gold)" }}>
                    {me.email}
                  </a>
                </div>
                <p style={{ fontSize: "13.5px", lineHeight: 1.55 }}>
                  Send a message through the Nether Portal or connect via GitHub and LinkedIn.
                </p>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <a className="mc-btn" href={me.github} target="_blank" rel="noopener noreferrer" style={{ flex: 1 }}>GitHub</a>
                  <a className="mc-btn secondary" href={me.linkedin} target="_blank" rel="noopener noreferrer" style={{ flex: 1 }}>LinkedIn</a>
                </div>
              </div>

              <div className="mc-dispatch-console">
                {sent ? (
                  <div style={{ textAlign: "center", padding: "24px", display: "grid", gap: "10px" }}>
                    <div style={{ fontFamily: "var(--font-pixel)", fontSize: "12px", color: "var(--gold)" }}>
                      MESSAGE DISPATCHED
                    </div>
                    <p style={{ fontSize: "13.5px", color: "var(--muted)" }}>
                      Your message crossed the portal safely.
                    </p>
                    <button type="button" className="mc-btn secondary" onClick={() => setSent(false)}>
                      Send Another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submitContact} style={{ display: "grid", gap: "10px" }}>
                    <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="contact-honeypot" />
                    <input className="mc-input" name="n" placeholder="Your Name" required />
                    <input className="mc-input" name="e" type="email" placeholder="Your Email" required />
                    <textarea className="mc-textarea" name="m" rows={4} minLength={5} maxLength={5000} placeholder="Your message..." required />
                    {error && <p role="alert" className="contact-error">{error}</p>}
                    <button className="mc-btn" type="submit" disabled={sending}>
                      {sending ? "Sending..." : "Send Through Portal"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
