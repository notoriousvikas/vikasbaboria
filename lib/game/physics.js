import { WORLD_BOUNDS } from "@/data/world";

const PLAYER_RADIUS = 0.42;
const PLAYER_HEIGHT = 1.75;

/**
 * Resolves 3D AABB collisions for the player against world structures & terrain floor.
 */
export function resolvePlayerPhysics(state, moveX, moveZ, dt, colliders) {
  const gravity = -26;
  state.vy += gravity * dt;

  // Horizontal X step
  let nextX = Math.max(WORLD_BOUNDS.minX, Math.min(WORLD_BOUNDS.maxX, state.x + moveX));
  if (!collidesHorizontally(nextX, state.y, state.z, colliders)) {
    state.x = nextX;
  }

  // Horizontal Z step
  let nextZ = Math.max(WORLD_BOUNDS.minZ, Math.min(WORLD_BOUNDS.maxZ, state.z + moveZ));
  if (!collidesHorizontally(state.x, state.y, nextZ, colliders)) {
    state.z = nextZ;
  }

  // Vertical Y step + ground detection
  let nextY = state.y + state.vy * dt;
  let grounded = false;

  // Base terrain floor (y = 0.5 is top of y=0 block)
  let floorY = 0.5;

  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i];
    if (
      state.x + PLAYER_RADIUS > c.minX &&
      state.x - PLAYER_RADIUS < c.maxX &&
      state.z + PLAYER_RADIUS > c.minZ &&
      state.z - PLAYER_RADIUS < c.maxZ
    ) {
      // Landing on top of a block/step
      if (state.y >= c.maxY - 0.15 && nextY <= c.maxY) {
        if (c.maxY > floorY) floorY = c.maxY;
      }
      // Hitting head on ceiling
      if (state.vy > 0 && state.y + PLAYER_HEIGHT <= c.minY + 0.15 && nextY + PLAYER_HEIGHT > c.minY) {
        nextY = c.minY - PLAYER_HEIGHT;
        state.vy = 0;
      }
    }
  }

  if (nextY <= floorY) {
    nextY = floorY;
    state.vy = 0;
    grounded = true;
  }

  state.y = nextY;
  state.grounded = grounded;
}

function collidesHorizontally(px, py, pz, colliders) {
  const minX = px - PLAYER_RADIUS;
  const maxX = px + PLAYER_RADIUS;
  const minZ = pz - PLAYER_RADIUS;
  const maxZ = pz + PLAYER_RADIUS;
  const minY = py + 0.1;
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
