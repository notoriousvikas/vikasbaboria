"use client";

import React, { useState } from "react";
import { PixelIcon } from "./PixelIcons";
import { playBlockClick, playPortalWhoosh } from "@/lib/retro-audio";

export default function ContactSection({ active, email, me }) {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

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
    } catch (submitError) {
      setError(submitError.message || "Message could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className={active ? "on" : ""} id="contact">
      <div className="mc-section-header">
        <h2 className="mc-section-title">NETHER PORTAL</h2>
        <span className="mc-section-sub">DIRECT DISPATCH &amp; LINKS</span>
      </div>

      <div className="mc-portal-layout">
        {/* Left: Obsidian Portal Archway */}
        <div className="mc-obsidian-arch">
          <div className="mc-portal-swirl">
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
              <PixelIcon name="portal" size={20} />
              <span style={{ fontFamily: "var(--font-pixel)", fontSize: "9px", color: "var(--sky-accent)" }}>
                PORTAL DESTINATION
              </span>
            </div>
            <div>
              <a
                href={`mailto:${email}`}
                style={{
                  fontFamily: "var(--font-pixel)",
                  fontSize: "clamp(11px, 1.8vw, 15px)",
                  color: "var(--gold)",
                  textDecoration: "underline",
                  wordBreak: "break-word",
                }}
              >
                {email}
              </a>
            </div>
          </div>

          <p style={{ fontSize: "14px", lineHeight: 1.6, color: "var(--cream)" }}>
            Whether you need a full-stack Next.js web application, Node.js &amp; MongoDB API architecture,
            or a distinctive interactive product — send a message through the portal.
          </p>

          {me && (
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <a className="mc-btn" href={me.github} target="_blank" rel="noopener noreferrer" style={{ flex: 1 }}>
                GitHub
              </a>
              <a className="mc-btn secondary" href={me.linkedin} target="_blank" rel="noopener noreferrer" style={{ flex: 1 }}>
                LinkedIn
              </a>
              <a className="mc-btn secondary" href={me.x} target="_blank" rel="noopener noreferrer" style={{ flex: 1 }}>
                X
              </a>
            </div>
          )}
        </div>

        {/* Right: Contact Form */}
        <div className="mc-dispatch-console">
          {sent ? (
            <div
              style={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                background: "var(--panel-elevated)",
                border: "2px solid var(--grass)",
                padding: "24px",
                textAlign: "center",
                gap: "12px",
              }}
            >
              <PixelIcon name="trophy" size={32} />
              <h3 style={{ fontFamily: "var(--font-pixel)", fontSize: "13px", color: "var(--gold)" }}>
                MESSAGE DISPATCHED
              </h3>
              <p style={{ fontSize: "14px", color: "var(--muted)" }}>
                Your message crossed the portal safely. Looking forward to connecting.
              </p>
              <button
                type="button"
                className="mc-btn secondary"
                onClick={() => {
                  playBlockClick();
                  setSent(false);
                }}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={submitContact} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="mc-pill">DISPATCH CONSOLE</span>
                <span style={{ fontFamily: "var(--font-pixel)", fontSize: "8px", color: "var(--muted)" }}>
                  PORTAL ONLINE
                </span>
              </div>

              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="contact-honeypot" />
              <input className="mc-input" name="n" placeholder="Your Name" required />
              <input className="mc-input" name="e" type="email" placeholder="Your Email" required />
              <textarea
                className="mc-textarea"
                name="m"
                rows={5}
                minLength={5}
                maxLength={5000}
                placeholder="Tell me about your project, idea, or role..."
                required
              />
              {error && (
                <p role="alert" className="contact-error">
                  {error}
                </p>
              )}
              <button
                className="mc-btn"
                type="submit"
                disabled={sending}
                style={{ width: "100%", padding: "12px" }}
                onClick={playBlockClick}
              >
                {sending ? "Sending Message..." : "Send Through Portal"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
