import * as THREE from "three";

/**
 * Smoothly interpolated procedural skeletal animation controller
 * supporting idle, walk, run, sprint, jump, fall, land, turn, celebrate, and interact.
 */
export class CharacterAnimator {
  constructor(rig) {
    this.rig = rig;
    this.time = 0;
    this.landTimer = 0;
    this.celebrateTimer = 0;
    this.interactTimer = 0;
  }

  triggerLand() {
    this.landTimer = 0.22;
  }

  triggerCelebrate() {
    this.celebrateTimer = 1.1;
  }

  triggerInteract() {
    this.interactTimer = 0.45;
  }

  update(dt, { speed, grounded, vy, turnDelta = 0 }) {
    this.time += dt;
    if (this.landTimer > 0) this.landTimer = Math.max(0, this.landTimer - dt);
    if (this.celebrateTimer > 0) this.celebrateTimer = Math.max(0, this.celebrateTimer - dt);
    if (this.interactTimer > 0) this.interactTimer = Math.max(0, this.interactTimer - dt);

    const r = this.rig;
    const blend = Math.min(1, dt * 14);

    // Target joint angles
    let pelvisY = 0.92;
    let torsoPitch = 0;
    let torsoRoll = THREE.MathUtils.clamp(-turnDelta * 0.45, -0.22, 0.22);
    let headPitch = 0;

    let lHipX = 0;
    let rHipX = 0;
    let lKneeX = 0;
    let rKneeX = 0;

    let lShX = 0;
    let rShX = 0;
    let lElbX = -0.15;
    let rElbX = -0.15;
    let lShZ = 0.1;
    let rShZ = -0.1;

    if (!grounded) {
      // Jump / Fall pose
      if (vy > 0.5) {
        torsoPitch = -0.08;
        lHipX = -0.45;
        rHipX = 0.35;
        lKneeX = 0.7;
        rKneeX = 0.25;
        lShX = -2.2;
        rShX = -1.6;
      } else {
        torsoPitch = 0.12;
        lHipX = -0.25;
        rHipX = -0.1;
        lKneeX = 0.45;
        rKneeX = 0.35;
        lShX = -0.9;
        rShX = -0.9;
        lShZ = 0.45;
        rShZ = -0.45;
      }
    } else if (this.celebrateTimer > 0) {
      // Celebration wave & hop
      const wave = Math.sin(this.time * 16) * 0.35;
      pelvisY = 0.92 + Math.abs(Math.sin(this.time * 10)) * 0.14;
      lShX = -2.6 + wave;
      rShX = -2.6 - wave;
      lShZ = 0.35;
      rShZ = -0.35;
    } else if (this.interactTimer > 0) {
      // Reach forward to interact
      torsoPitch = 0.22;
      rShX = -1.35;
      rElbX = -0.4;
    } else if (this.landTimer > 0) {
      // Soft landing crouch
      pelvisY = 0.76;
      torsoPitch = 0.22;
      lHipX = -0.5;
      rHipX = -0.5;
      lKneeX = 0.9;
      rKneeX = 0.9;
      lShX = 0.35;
      rShX = 0.35;
    } else if (speed > 0.4) {
      // Walk / Run / Sprint cycle
      const isSprint = speed > 7.5;
      const freq = isSprint ? 13.5 : speed > 4.5 ? 10.5 : 7.5;
      const amp = isSprint ? 0.88 : speed > 4.5 ? 0.68 : 0.45;
      const phase = this.time * freq;

      pelvisY = 0.92 + Math.abs(Math.sin(phase)) * (isSprint ? 0.08 : 0.045);
      torsoPitch = isSprint ? 0.22 : 0.1;

      lHipX = Math.sin(phase) * amp;
      rHipX = -Math.sin(phase) * amp;
      lKneeX = Math.max(0, -Math.cos(phase) * amp * 1.15);
      rKneeX = Math.max(0, Math.cos(phase) * amp * 1.15);

      lShX = -Math.sin(phase) * amp * 0.85;
      rShX = Math.sin(phase) * amp * 0.85;
      lElbX = isSprint ? -1.1 : -0.5;
      rElbX = isSprint ? -1.1 : -0.5;
    } else {
      // Natural Idle Breathing
      const breath = Math.sin(this.time * 2.2);
      pelvisY = 0.92 + breath * 0.012;
      headPitch = breath * 0.03;
      lShZ = 0.1 + breath * 0.025;
      rShZ = -0.1 - breath * 0.025;
    }

    // Smoothly interpolate all joints
    r.pelvis.position.y = THREE.MathUtils.lerp(r.pelvis.position.y, pelvisY, blend);
    r.torso.rotation.x = THREE.MathUtils.lerp(r.torso.rotation.x, torsoPitch, blend);
    r.torso.rotation.z = THREE.MathUtils.lerp(r.torso.rotation.z, torsoRoll, blend);
    r.head.rotation.x = THREE.MathUtils.lerp(r.head.rotation.x, headPitch, blend);

    r.leftHip.rotation.x = THREE.MathUtils.lerp(r.leftHip.rotation.x, lHipX, blend);
    r.rightHip.rotation.x = THREE.MathUtils.lerp(r.rightHip.rotation.x, rHipX, blend);
    r.leftKnee.rotation.x = THREE.MathUtils.lerp(r.leftKnee.rotation.x, lKneeX, blend);
    r.rightKnee.rotation.x = THREE.MathUtils.lerp(r.rightKnee.rotation.x, rKneeX, blend);

    r.leftShoulder.rotation.x = THREE.MathUtils.lerp(r.leftShoulder.rotation.x, lShX, blend);
    r.rightShoulder.rotation.x = THREE.MathUtils.lerp(r.rightShoulder.rotation.x, rShX, blend);
    r.leftShoulder.rotation.z = THREE.MathUtils.lerp(r.leftShoulder.rotation.z, lShZ, blend);
    r.rightShoulder.rotation.z = THREE.MathUtils.lerp(r.rightShoulder.rotation.z, rShZ, blend);
    r.leftElbow.rotation.x = THREE.MathUtils.lerp(r.leftElbow.rotation.x, lElbX, blend);
    r.rightElbow.rotation.x = THREE.MathUtils.lerp(r.rightElbow.rotation.x, rElbX, blend);
  }
}
