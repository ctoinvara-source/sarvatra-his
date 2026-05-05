// Physics Engine — browser-native TypeScript, no external deps

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface AABB {
  min: Vec3;
  max: Vec3;
}

export interface PhysicsBody {
  position: Vec3;
  velocity: Vec3;
  acceleration: Vec3;
  force: Vec3;
  mass: number; // kg
  friction: number; // 0–1, dimensionless coefficient
  drag: number; // drag coefficient (Cd * A / 2)
  bounds?: AABB; // optional collision box in local space
}

export function createBody(overrides?: Partial<PhysicsBody>): PhysicsBody {
  return {
    position: { x: 0, y: 0, z: 0 },
    velocity: { x: 0, y: 0, z: 0 },
    acceleration: { x: 0, y: 0, z: 0 },
    force: { x: 0, y: 0, z: 0 },
    mass: 1,
    friction: 0.05,
    drag: 0.01,
    ...overrides,
  };
}

// ── Force accumulators ─────────────────────────────────────────────────────

export function applyForce(body: PhysicsBody, force: Vec3): void {
  body.force.x += force.x;
  body.force.y += force.y;
  body.force.z += force.z;
}

export function applyGravity(body: PhysicsBody, g = 9.81): void {
  body.force.y -= body.mass * g;
}

export function applyDrag(body: PhysicsBody): void {
  const speed = Math.sqrt(
    body.velocity.x ** 2 + body.velocity.y ** 2 + body.velocity.z ** 2,
  );
  if (speed < 1e-6) return;
  const mag = body.drag * speed * speed;
  body.force.x -= (body.velocity.x / speed) * mag;
  body.force.y -= (body.velocity.y / speed) * mag;
  body.force.z -= (body.velocity.z / speed) * mag;
}

export function applyFriction(body: PhysicsBody): void {
  // Applies friction to horizontal (x/z) velocity only
  const hSpeed = Math.sqrt(body.velocity.x ** 2 + body.velocity.z ** 2);
  if (hSpeed < 1e-6) return;
  const frictionMag = body.friction * body.mass * 9.81;
  body.force.x -= (body.velocity.x / hSpeed) * frictionMag;
  body.force.z -= (body.velocity.z / hSpeed) * frictionMag;
}

// ── Euler integration step ────────────────────────────────────────────────

export function integrateStep(body: PhysicsBody, dt: number): void {
  if (dt <= 0) return;
  // a = F / m
  body.acceleration.x = body.force.x / body.mass;
  body.acceleration.y = body.force.y / body.mass;
  body.acceleration.z = body.force.z / body.mass;
  // v += a * dt
  body.velocity.x += body.acceleration.x * dt;
  body.velocity.y += body.acceleration.y * dt;
  body.velocity.z += body.acceleration.z * dt;
  // p += v * dt
  body.position.x += body.velocity.x * dt;
  body.position.y += body.velocity.y * dt;
  body.position.z += body.velocity.z * dt;
  // Clear accumulated force
  body.force.x = 0;
  body.force.y = 0;
  body.force.z = 0;
}

// ── AABB Collision detection ──────────────────────────────────────────────

function worldAABB(body: PhysicsBody): AABB {
  const b = body.bounds ?? {
    min: { x: -0.5, y: -0.5, z: -0.5 },
    max: { x: 0.5, y: 0.5, z: 0.5 },
  };
  return {
    min: {
      x: body.position.x + b.min.x,
      y: body.position.y + b.min.y,
      z: body.position.z + b.min.z,
    },
    max: {
      x: body.position.x + b.max.x,
      y: body.position.y + b.max.y,
      z: body.position.z + b.max.z,
    },
  };
}

export function detectCollision(body: PhysicsBody, obstacles: AABB[]): boolean {
  const wb = worldAABB(body);
  for (const obs of obstacles) {
    if (
      wb.min.x <= obs.max.x &&
      wb.max.x >= obs.min.x &&
      wb.min.y <= obs.max.y &&
      wb.max.y >= obs.min.y &&
      wb.min.z <= obs.max.z &&
      wb.max.z >= obs.min.z
    ) {
      return true;
    }
  }
  return false;
}

// ── PhysicsEngine class ───────────────────────────────────────────────────

export class PhysicsEngine {
  private bodies = new Map<string, PhysicsBody>();
  private obstacles: AABB[] = [];
  private _time = 0;

  get time(): number {
    return this._time;
  }

  addBody(id: string, body: PhysicsBody): void {
    this.bodies.set(id, body);
  }

  removeBody(id: string): void {
    this.bodies.delete(id);
  }

  getBody(id: string): PhysicsBody | undefined {
    return this.bodies.get(id);
  }

  setObstacles(obstacles: AABB[]): void {
    this.obstacles = obstacles;
  }

  /** Advance all bodies by dt seconds. Returns collision map. */
  step(dt: number): Map<string, boolean> {
    const collisions = new Map<string, boolean>();
    this.bodies.forEach((body, id) => {
      applyGravity(body);
      applyDrag(body);
      applyFriction(body);
      integrateStep(body, dt);
      collisions.set(id, detectCollision(body, this.obstacles));
    });
    this._time += dt;
    return collisions;
  }

  reset(): void {
    this.bodies.clear();
    this._time = 0;
  }
}
