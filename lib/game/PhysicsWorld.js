import * as THREE from "three";
import { WORLD_BOUNDS } from "@/data/world";

const PLAYER_RADIUS = 0.4;
const PLAYER_HEIGHT = 1.85;

/**
 * Smooth acceleration/deceleration player physics with slope/terrain height,
 * stairs/platforms support, jump gravity, and solid AABB collision resolution.
 */
export function stepPlayerPhysics(state, input, dt, colliders, getTerrainHeight) {
  const maxSpeed = input.sprint ? 10.2 : 6.4;
  const accel = state.grounded ? 34 : 16;
  const friction = state.grounded ? 26 : 4;

  // Desired horizontal velocity
  const targetVx = input.dirX * maxSpeed;
  const targetVz = input.dirZ * maxSpeed;

  const rate = input.hasInput ? accel : friction;
  state.vx = THREE.MathUtils.lerp(state.vx, targetVx, Math.min(1, rate * dt));
  state.vz = THREE.MathUtils.lerp(state.vz, targetVz, Math.min(1, rate * dt));

  // Gravity
  state.vy += -26 * dt;

  // Horizontal X
  const nextX = THREE.MathUtils.clamp(state.x + state.vx * dt, WORLD_BOUNDS.minX, WORLD_BOUNDS.maxX);
  if (!hitsCollider(nextX, state.y, state.z, colliders)) {
    state.x = nextX;
  } else {
    state.vx = 0;
  }

  // Horizontal Z
  const nextZ = THREE.MathUtils.clamp(state.z + state.vz * dt, WORLD_BOUNDS.minZ, WORLD_BOUNDS.maxZ);
  if (!hitsCollider(state.x, state.y, nextZ, colliders)) {
    state.z = nextZ;
  } else {
    state.vz = 0;
  }

  // Vertical Y + Terrain & Platform Ground Detection
  const terrainY = getTerrainHeight(state.x, state.z);
  let floorY = terrainY;

  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    if (
      state.x + PLAYER_RADIUS > c.minX &&
      state.x - PLAYER_RADIUS < c.maxX &&
      state.z + PLAYER_RADIUS > c.minZ &&
      state.z - PLAYER_RADIUS < c.maxZ
    ) {
      // Allow stepping up small stairs/ledges (<= 0.65) or landing on platforms
      if (state.y >= c.maxY - 0.65 && c.maxY > floorY) {
        floorY = c.maxY;
      }
      if (state.vy > 0 && state.y + PLAYER_HEIGHT <= c.minY + 0.15 && state.y + state.vy * dt + PLAYER_HEIGHT > c.minY) {
        state.vy = 0;
      }
    }
  }

  const wasGrounded = state.grounded;
  let nextY = state.y + state.vy * dt;
  let landed = false;

  if (nextY <= floorY) {
    if (!wasGrounded && state.vy < -4.5) {
      landed = true;
    }
    nextY = floorY;
    state.vy = 0;
    state.grounded = true;
  } else {
    state.grounded = false;
  }

  state.y = nextY;

  // Smoothly rotate character toward movement direction
  const horizSpeed = Math.hypot(state.vx, state.vz);
  let turnDelta = 0;
  if (horizSpeed > 0.45) {
    const targetFacing = Math.atan2(state.vx, state.vz);
    let diff = targetFacing - state.facingYaw;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    const step = diff * Math.min(1, dt * 12);
    state.facingYaw += step;
    turnDelta = step;
  }

  return { horizSpeed, landed, turnDelta };
}

function hitsCollider(px, py, pz, colliders) {
  const minX = px - PLAYER_RADIUS;
  const maxX = px + PLAYER_RADIUS;
  const minZ = pz - PLAYER_RADIUS;
  const maxZ = pz + PLAYER_RADIUS;
  // +0.66 allows smoothly stepping onto 0.6-unit stairs/bridges without blocking
  const minY = py + 0.66;
  const maxY = py + PLAYER_HEIGHT - 0.05;

  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    if (
      maxX > c.minX &&
      minX < c.maxX &&
      maxZ > c.minZ &&
      minZ < c.maxZ &&
      maxY > c.minY &&
      minY < c.maxY
    ) {
      return true;
    }
  }
  return false;
}
