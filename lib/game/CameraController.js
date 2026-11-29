import * as THREE from "three";

/**
 * Third-person adventure camera with smooth follow lag, mouse rotation,
 * scroll zoom, cinematic intro orbit, and raycast wall/terrain collision.
 */
export class CameraController {
  constructor(camera) {
    this.camera = camera;
    this.yaw = Math.PI;
    this.pitch = 0.28;
    this.distance = 6.8;
    this.targetDistance = 6.8;
    this.lookTarget = new THREE.Vector3(0, 2, 4);
    this.raycaster = new THREE.Raycaster();
    this.cinematicTime = 0;
    this.inCinematic = false;
  }

  startCinematic() {
    this.inCinematic = true;
    this.cinematicTime = 0;
  }

  adjustZoom(delta) {
    this.targetDistance = THREE.MathUtils.clamp(this.targetDistance + delta * 0.004, 4.0, 12.5);
  }

  rotate(dx, dy) {
    this.yaw -= dx * 0.0045;
    this.pitch = THREE.MathUtils.clamp(this.pitch + dy * 0.0038, 0.08, 1.08);
  }

  update(dt, playerPos, obstacleMeshes, getTerrainHeight) {
    this.distance = THREE.MathUtils.lerp(this.distance, this.targetDistance, Math.min(1, dt * 8));

    if (this.inCinematic) {
      this.cinematicTime += dt;
      const t = Math.min(1, this.cinematicTime / 2.2);
      const angle = Math.PI + (1 - t) * 1.35;
      const dist = 12 - t * (12 - this.distance);
      const cx = playerPos.x - Math.sin(angle) * dist;
      const cz = playerPos.z - Math.cos(angle) * dist;
      const cy = playerPos.y + 4.5 - t * 1.5;

      this.camera.position.set(cx, cy, cz);
      this.camera.lookAt(playerPos.x, playerPos.y + 1.4, playerPos.z);
      if (t >= 1) this.inCinematic = false;
      return;
    }

    const desiredTarget = new THREE.Vector3(playerPos.x, playerPos.y + 1.45, playerPos.z);
    this.lookTarget.lerp(desiredTarget, Math.min(1, dt * 12));

    const dirX = -Math.sin(this.yaw) * Math.cos(this.pitch);
    const dirY = Math.sin(this.pitch);
    const dirZ = -Math.cos(this.yaw) * Math.cos(this.pitch);
    const dir = new THREE.Vector3(dirX, dirY, dirZ).normalize();

    let safeDist = this.distance;

    // Prevent camera from clipping through buildings/obstacles
    if (obstacleMeshes && obstacleMeshes.length > 0) {
      this.raycaster.set(this.lookTarget, dir);
      this.raycaster.far = this.distance;
      const hits = this.raycaster.intersectObjects(obstacleMeshes, false);
      if (hits.length > 0 && hits[0].distance < safeDist) {
        safeDist = Math.max(1.8, hits[0].distance - 0.35);
      }
    }

    let camX = this.lookTarget.x + dir.x * safeDist;
    let camY = this.lookTarget.y + dir.y * safeDist;
    let camZ = this.lookTarget.z + dir.z * safeDist;

    // Prevent camera from dipping below terrain
    if (getTerrainHeight) {
      const groundAtCam = getTerrainHeight(camX, camZ) + 0.65;
      if (camY < groundAtCam) camY = groundAtCam;
    }

    this.camera.position.lerp(new THREE.Vector3(camX, camY, camZ), Math.min(1, dt * 14));
    this.camera.lookAt(this.lookTarget);
  }
}
