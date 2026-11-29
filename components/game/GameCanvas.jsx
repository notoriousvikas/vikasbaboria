"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { LOCATIONS, SPAWN_POINT } from "@/data/world";
import { createCharacterModel } from "@/lib/game/CharacterModel";
import { CharacterAnimator } from "@/lib/game/CharacterAnimations";
import { CameraController } from "@/lib/game/CameraController";
import { stepPlayerPhysics } from "@/lib/game/PhysicsWorld";
import { buildTerrainMesh, getTerrainHeight } from "@/lib/game/Terrain";
import { buildLivingEnvironment } from "@/lib/game/Environment";
import { buildWorldBuildings } from "@/lib/game/Buildings";
import { playBlockClick, playChestOpen } from "@/lib/retro-audio";

export default function GameCanvas({
  started,
  paused,
  isNight,
  teleportTarget,
  onTeleportComplete,
  mobileInputRef,
  onPlayerUpdate,
  onNearbyLocationChange,
  onInteract,
  onCollectibleFound,
  onLocationDiscovered,
  onPauseToggle,
}) {
  const containerRef = useRef(null);
  const pausedRef = useRef(paused);
  const startedRef = useRef(started);
  const isNightRef = useRef(isNight);
  const nearbyRef = useRef(null);
  const camCtrlRef = useRef(null);
  const animatorRef = useRef(null);
  const discoveredRef = useRef(new Set());

  const playerStateRef = useRef({
    x: SPAWN_POINT.x,
    y: SPAWN_POINT.y,
    z: SPAWN_POINT.z,
    vx: 0,
    vy: 0,
    vz: 0,
    grounded: true,
    facingYaw: Math.PI,
  });

  pausedRef.current = paused;
  startedRef.current = started;
  isNightRef.current = isNight;

  // Trigger cinematic intro pan when player clicks START GAME
  useEffect(() => {
    if (started && camCtrlRef.current) {
      camCtrlRef.current.startCinematic();
      animatorRef.current?.triggerCelebrate();
    }
  }, [started]);

  // Handle fast-travel / Return to Spawn
  useEffect(() => {
    if (!teleportTarget) return;
    const p = playerStateRef.current;
    p.x = teleportTarget.x;
    p.y = getTerrainHeight(teleportTarget.x, teleportTarget.z) + 0.5;
    p.z = teleportTarget.z;
    p.vx = 0;
    p.vy = 0;
    p.vz = 0;
    if (typeof teleportTarget.yaw === "number") {
      p.facingYaw = teleportTarget.yaw;
      if (camCtrlRef.current) camCtrlRef.current.yaw = teleportTarget.yaw;
    }
    onTeleportComplete?.();
  }, [teleportTarget, onTeleportComplete]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x6cb4e8);
    scene.fog = new THREE.Fog(0x6cb4e8, 42, 115);

    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      180
    );
    const camCtrl = new CameraController(camera);
    camCtrlRef.current = camCtrl;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.72);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.25);
    sunLight.position.set(32, 48, 24);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 5;
    sunLight.shadow.camera.far = 120;
    sunLight.shadow.camera.left = -48;
    sunLight.shadow.camera.right = 48;
    sunLight.shadow.camera.top = 48;
    sunLight.shadow.camera.bottom = -48;
    scene.add(sunLight);

    // Build Minecraft Voxel Terrain, Living Environment, and Voxel Buildings
    const colliders = [];
    const obstacleMeshes = [];
    const voxelMats = buildTerrainMesh(scene, colliders);
    const { collectibles, updateEnvironment } = buildLivingEnvironment(scene, colliders, obstacleMeshes, voxelMats);
    const { portalPlane, caveCrystal } = buildWorldBuildings(scene, colliders, obstacleMeshes, voxelMats);

    // Original Stylized 3D Character Rig & Animator
    const charRig = createCharacterModel();
    scene.add(charRig.root);
    const animator = new CharacterAnimator(charRig);
    animatorRef.current = animator;

    // Input State
    const keys = {};
    let isDragging = false;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let touchLookId = null;
    let lastTouchX = 0;
    let lastTouchY = 0;

    const onKeyDown = (e) => {
      keys[e.code] = true;
      if (!startedRef.current) return;

      if (e.code === "Escape") {
        onPauseToggle?.();
      } else if (e.code === "KeyE" && !pausedRef.current && nearbyRef.current) {
        playBlockClick();
        animator.triggerInteract();
        onInteract?.(nearbyRef.current);
      } else if (e.code === "Space" && !pausedRef.current && playerStateRef.current.grounded) {
        playerStateRef.current.vy = 9.8;
        playerStateRef.current.grounded = false;
      }
    };

    const onKeyUp = (e) => {
      keys[e.code] = false;
    };

    const onMouseDown = (e) => {
      if (!startedRef.current || pausedRef.current) return;
      isDragging = true;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
    };

    const onMouseMove = (e) => {
      if (!startedRef.current || pausedRef.current || !isDragging) return;
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      camCtrl.rotate(dx, dy);
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onWheel = (e) => {
      if (!startedRef.current || pausedRef.current) return;
      camCtrl.adjustZoom(e.deltaY);
    };

    const onTouchStart = (e) => {
      if (!startedRef.current || pausedRef.current) return;
      for (const touch of e.changedTouches) {
        if (touchLookId === null && touch.target === renderer.domElement) {
          touchLookId = touch.identifier;
          lastTouchX = touch.clientX;
          lastTouchY = touch.clientY;
        }
      }
    };

    const onTouchMove = (e) => {
      if (touchLookId === null) return;
      for (const touch of e.changedTouches) {
        if (touch.identifier === touchLookId) {
          const dx = touch.clientX - lastTouchX;
          const dy = touch.clientY - lastTouchY;
          lastTouchX = touch.clientX;
          lastTouchY = touch.clientY;
          camCtrl.rotate(dx * 1.25, dy * 1.25);
        }
      }
    };

    const onTouchEnd = (e) => {
      for (const touch of e.changedTouches) {
        if (touch.identifier === touchLookId) touchLookId = null;
      }
    };

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    renderer.domElement.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    renderer.domElement.addEventListener("wheel", onWheel, { passive: true });
    renderer.domElement.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    window.addEventListener("resize", onResize);

    let animId = 0;
    let lastTime = performance.now();
    let hudTick = 0;

    const animate = (now) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Day / Night Lighting
      const targetBg = isNightRef.current ? 0x0b132b : 0x6cb4e8;
      scene.background.lerp(new THREE.Color(targetBg), 0.06);
      scene.fog.color.copy(scene.background);
      ambientLight.intensity = THREE.MathUtils.lerp(ambientLight.intensity, isNightRef.current ? 0.45 : 0.82, 0.06);
      sunLight.intensity = THREE.MathUtils.lerp(sunLight.intensity, isNightRef.current ? 0.55 : 1.25, 0.06);

      // Living Environment Animations
      updateEnvironment(now, dt);
      portalPlane.material.opacity = 0.62 + Math.sin(now * 0.005) * 0.16;
      caveCrystal.rotation.y += dt * 1.5;

      const p = playerStateRef.current;
      let horizSpeed = 0;
      let turnDelta = 0;

      if (startedRef.current && !pausedRef.current) {
        let forward = 0;
        let strafe = 0;
        if (keys["KeyW"] || keys["ArrowUp"]) forward += 1;
        if (keys["KeyS"] || keys["ArrowDown"]) forward -= 1;
        if (keys["KeyA"] || keys["ArrowLeft"]) strafe -= 1;
        if (keys["KeyD"] || keys["ArrowRight"]) strafe += 1;

        const mob = mobileInputRef?.current;
        if (mob) {
          forward += mob.moveY || 0;
          strafe += mob.moveX || 0;
          if (mob.jump && p.grounded) {
            p.vy = 9.8;
            p.grounded = false;
            mob.jump = false;
          }
          if (mob.interact && nearbyRef.current) {
            playBlockClick();
            animator.triggerInteract();
            onInteract?.(nearbyRef.current);
            mob.interact = false;
          }
        }

        const len = Math.hypot(forward, strafe);
        const hasInput = len > 0.05;
        let dirX = 0;
        let dirZ = 0;

        if (hasInput) {
          const nf = forward / Math.max(1, len);
          const ns = strafe / Math.max(1, len);
          const sinY = Math.sin(camCtrl.yaw);
          const cosY = Math.cos(camCtrl.yaw);
          dirX = sinY * nf - cosY * ns;
          dirZ = cosY * nf + sinY * ns;
        }

        const sprint = Boolean(keys["ShiftLeft"] || keys["ShiftRight"]);
        const res = stepPlayerPhysics(p, { dirX, dirZ, hasInput, sprint }, dt, colliders, getTerrainHeight);
        horizSpeed = res.horizSpeed;
        turnDelta = res.turnDelta;
        if (res.landed) animator.triggerLand();

        // Check Collectibles
        for (const item of collectibles) {
          if (!item.collected) {
            const dist = Math.hypot(p.x - item.x, p.z - item.z);
            if (dist < 1.6 && Math.abs(p.y - item.y) < 2.2) {
              item.collected = true;
              item.mesh.visible = false;
              playChestOpen();
              animator.triggerCelebrate();
              onCollectibleFound?.(item);
            }
          }
        }

        // Check Nearby Locations & Discovery
        let found = null;
        let bestDist = Infinity;
        for (const loc of LOCATIONS) {
          const dist = Math.hypot(p.x - loc.x, p.z - loc.z);
          if (dist <= loc.radius && dist < bestDist) {
            bestDist = dist;
            found = loc;
          }
        }
        if (found && !discoveredRef.current.has(found.id)) {
          discoveredRef.current.add(found.id);
          onLocationDiscovered?.(found);
        }
        if (found?.id !== nearbyRef.current?.id) {
          nearbyRef.current = found;
          onNearbyLocationChange?.(found);
        }
      }

      // Sync Character Model & Skeletal Animations
      charRig.root.position.set(p.x, p.y, p.z);
      charRig.root.rotation.y = p.facingYaw;
      animator.update(dt, { speed: horizSpeed, grounded: p.grounded, vy: p.vy, turnDelta });

      // Update 3rd-Person Camera
      camCtrl.update(dt, p, obstacleMeshes, getTerrainHeight);

      hudTick += dt;
      if (hudTick > 0.1) {
        hudTick = 0;
        onPlayerUpdate?.({ x: Math.round(p.x), y: Math.round(p.y), z: Math.round(p.z), yaw: p.facingYaw });
      }

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      renderer.domElement.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      renderer.domElement.removeEventListener("wheel", onWheel);
      renderer.domElement.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("resize", onResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="game-canvas-wrap" />;
}
