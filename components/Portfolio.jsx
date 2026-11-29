"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { me, projects, inventoryCategories, quests } from "@/data/portfolio";
import { SPAWN_POINT } from "@/data/world";
import { setSfxEnabled, playBlockClick, playChestOpen } from "@/lib/retro-audio";
import GameCanvas from "./game/GameCanvas";
import GameHUD from "./game/GameHUD";
import PortfolioModals from "./game/PortfolioModals";
import { PixelIcon } from "./portfolio/PixelIcons";

export default function Portfolio() {
  const [loading, setLoading] = useState(true);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [isNight, setIsNight] = useState(false);
  const [sfxOn, setSfxOn] = useState(false);
  const [showTutorial, setShowTutorial] = useState(true);

  const [coords, setCoords] = useState({ x: SPAWN_POINT.x, y: 1, z: SPAWN_POINT.z });
  const [nearby, setNearby] = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [collectedIds, setCollectedIds] = useState([]);
  const [discoveredIds, setDiscoveredIds] = useState([]);
  const [xp, setXp] = useState(0);
  const [toastMsg, setToastMsg] = useState("");
  const [teleportTarget, setTeleportTarget] = useState(null);

  const toastTimerRef = useRef(null);
  const mobileInputRef = useRef({ moveX: 0, moveY: 0, jump: false, interact: false });

  useEffect(() => {
    document.documentElement.dataset.theme = isNight ? "dark" : "light";
  }, [isNight]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 750);
    return () => window.clearTimeout(timer);
  }, []);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(""), 3200);
  }, []);

  const toggleSfx = () => {
    const next = !sfxOn;
    setSfxOn(next);
    setSfxEnabled(next);
    if (next) playBlockClick();
  };

  const handleStartGame = () => {
    playChestOpen();
    setStarted(true);
    setPaused(false);
    showToast("WELCOME TO VIKAS'S 3D ADVENTURE WORLD!");
  };

  const handleInteract = useCallback((loc) => {
    if (!loc) return;
    setActiveModal(loc);
    setPaused(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveModal(null);
    setPaused(false);
  }, []);

  const handleCollectibleFound = useCallback(
    (item) => {
      setCollectedIds((prev) => {
        if (prev.includes(item.id)) return prev;
        setXp((x) => x + (item.xp || 50));
        showToast(`COLLECTED ${item.label.toUpperCase()} (+${item.xp || 50} XP)`);
        return [...prev, item.id];
      });
    },
    [showToast]
  );

  const handleLocationDiscovered = useCallback(
    (loc) => {
      setDiscoveredIds((prev) => {
        if (prev.includes(loc.id)) return prev;
        setXp((x) => x + 75);
        showToast(`DISCOVERED: ${loc.shortName.toUpperCase()} (+75 XP)`);
        return [...prev, loc.id];
      });
    },
    [showToast]
  );

  const handleTeleport = useCallback((loc) => {
    setTeleportTarget({
      x: loc.x,
      y: 1.5,
      z: loc.z + (loc.z < 0 ? 3.4 : -3.4),
      yaw: loc.z < 0 ? Math.PI : 0,
    });
  }, []);

  const handleReturnToSpawn = () => {
    playBlockClick();
    setTeleportTarget({ ...SPAWN_POINT, yaw: Math.PI });
    setPaused(false);
  };

  return (
    <div className="game-root">
      {/* Live 3D Adventure World */}
      <GameCanvas
        started={started}
        paused={paused || Boolean(activeModal)}
        isNight={isNight}
        teleportTarget={teleportTarget}
        onTeleportComplete={() => setTeleportTarget(null)}
        mobileInputRef={mobileInputRef}
        onPlayerUpdate={setCoords}
        onNearbyLocationChange={setNearby}
        onInteract={handleInteract}
        onCollectibleFound={handleCollectibleFound}
        onLocationDiscovered={handleLocationDiscovered}
        onPauseToggle={() => {
          if (activeModal) {
            handleCloseModal();
          } else if (started) {
            setPaused((p) => !p);
          }
        }}
      />

      {/* Active Gameplay HUD */}
      {started && !activeModal && (
        <GameHUD
          me={me}
          coords={coords}
          nearby={nearby}
          xp={xp}
          collectedCount={collectedIds.length}
          discoveredCount={discoveredIds.length}
          toastMsg={toastMsg}
          sfxOn={sfxOn}
          isNight={isNight}
          showTutorial={showTutorial}
          onToggleSfx={toggleSfx}
          onToggleTheme={() => setIsNight((n) => !n)}
          onToggleTutorial={() => setShowTutorial((t) => !t)}
          onPause={() => setPaused(true)}
          onInteract={handleInteract}
          onTeleport={handleTeleport}
          mobileInputRef={mobileInputRef}
        />
      )}

      {/* Retro Loading & Title Screen */}
      {!started && (
        <div className="game-overlay-screen">
          <div className="game-title-card">
            <div style={{ display: "flex", justifyContent: "center", gap: "10px", alignItems: "center" }}>
              <PixelIcon name="grass" size={28} />
              <span className="mc-pill">3D ADVENTURE PORTFOLIO</span>
            </div>

            <h1 style={{ fontFamily: "var(--font-pixel)", fontSize: "clamp(18px, 3vw, 26px)", color: "var(--gold)", lineHeight: 1.4 }}>
              {me.name}
            </h1>

            <p style={{ fontSize: "14px", color: "#D1D5DB", lineHeight: 1.6 }}>
              {me.role} • Explore a living 3D world with hills, rivers, bridges, parkour platforms,
              secret caves, and interactive project headquarters for <strong>getNotify</strong>,{" "}
              <strong>AyuRaksha</strong>, <strong>NAC</strong>, and <strong>Campux</strong>.
            </p>

            {loading ? (
              <div>
                <div style={{ fontFamily: "var(--font-pixel)", fontSize: "9px", color: "var(--sky-accent)" }}>
                  GENERATING TERRAIN &amp; STRUCTURES...
                </div>
                <div className="mc-loading-bar">
                  <div className="mc-loading-fill" />
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="mc-btn"
                style={{ width: "100%", padding: "14px", fontSize: "12px" }}
                onClick={handleStartGame}
              >
                <PixelIcon name="sword" size={16} />
                <span>START GAME</span>
              </button>
            )}

            <div style={{ fontFamily: "var(--font-pixel)", fontSize: "8px", color: "#9CA3AF", lineHeight: 1.6 }}>
              WASD: MOVE • SHIFT: SPRINT • SPACE: JUMP • DRAG: CAMERA • SCROLL: ZOOM • E: INTERACT
            </div>
          </div>
        </div>
      )}

      {/* Pause Menu */}
      {started && paused && !activeModal && (
        <div className="game-overlay-screen">
          <div className="game-title-card" style={{ maxWidth: "400px" }}>
            <h2 style={{ fontFamily: "var(--font-pixel)", fontSize: "16px", color: "var(--gold)" }}>
              GAME PAUSED
            </h2>
            <div style={{ display: "grid", gap: "10px" }}>
              <button
                type="button"
                className="mc-btn"
                onClick={() => {
                  playBlockClick();
                  setPaused(false);
                }}
              >
                Resume Game
              </button>
              <button type="button" className="mc-btn secondary" onClick={handleReturnToSpawn}>
                Return to Spawn Village
              </button>
              <button
                type="button"
                className="mc-btn secondary"
                onClick={() => {
                  playBlockClick();
                  setShowTutorial(true);
                  setPaused(false);
                }}
              >
                Show Controls Guide
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Portfolio Location Modal */}
      <PortfolioModals
        activeModal={activeModal}
        onClose={handleCloseModal}
        me={me}
        projects={projects}
        inventoryCategories={inventoryCategories}
        quests={quests}
      />
    </div>
  );
}
