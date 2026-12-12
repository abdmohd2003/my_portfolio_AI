/**
 * Oneko behaviour for the pixel cat.
 *
 * Port of oneko.js (MIT, https://github.com/adryd325/oneko.js). It keeps the
 * original feel: it takes 10 px steps at 10 frames per second, crouches in an
 * "alert" pose before it moves, scratches itself or sleeps when it is bored,
 * and picks one of eight walk directions.
 *
 * The sprite sheet is a 8 x 4 grid of 32 px frames.
 */

export type KittenSprite =
  | "idle"
  | "alert"
  | "scratchSelf"
  | "scratchWallN"
  | "scratchWallS"
  | "scratchWallE"
  | "scratchWallW"
  | "tired"
  | "sleeping"
  | "N"
  | "NE"
  | "E"
  | "SE"
  | "S"
  | "SW"
  | "W"
  | "NW";

/** Cell positions on the 256 x 128 sheet, in 32 px frames. */
const SPRITE_SETS: Record<KittenSprite, readonly (readonly [number, number])[]> = {
  idle: [[3, 3]],
  alert: [[7, 3]],
  scratchSelf: [
    [5, 0],
    [6, 0],
    [7, 0],
  ],
  scratchWallN: [
    [0, 0],
    [0, 1],
  ],
  scratchWallS: [
    [7, 1],
    [6, 2],
  ],
  scratchWallE: [
    [2, 2],
    [2, 3],
  ],
  scratchWallW: [
    [4, 0],
    [4, 1],
  ],
  tired: [[3, 2]],
  sleeping: [
    [2, 0],
    [2, 1],
  ],
  N: [
    [1, 2],
    [1, 3],
  ],
  NE: [
    [0, 2],
    [0, 3],
  ],
  E: [
    [3, 0],
    [3, 1],
  ],
  SE: [
    [5, 1],
    [5, 2],
  ],
  S: [
    [6, 3],
    [7, 2],
  ],
  SW: [
    [5, 3],
    [6, 1],
  ],
  W: [
    [4, 2],
    [4, 3],
  ],
  NW: [
    [1, 0],
    [1, 1],
  ],
};

/** One sprite cell on the sheet. */
export function kittenSpriteCell(name: KittenSprite, index: number) {
  const set = SPRITE_SETS[name];
  return set[Math.abs(index) % set.length];
}

/** Oneko takes one 10 px step every 100 ms. */
export const KITTEN_STEP_MS = 100;
const KITTEN_SPEED = 10;
const KITTEN_STOP = 48;

/** Display size: 48 px keeps every sprite pixel on a whole device pixel. */
export const KITTEN_PX = 48;
export const KITTEN_PX_COMPACT = 32;

type TickInput = {
  width: number;
  height: number;
  pointerX: number;
  pointerY: number;
  /** Touch or narrow screens: the cat stays put and only scratches on taps. */
  anchored: boolean;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export class KittenBrain {
  x = 0;
  y = 0;
  sprite: KittenSprite = "idle";
  frame = 0;
  placed = false;

  private ticks = 0;
  private idleTime = 0;
  private idleAnimation: KittenSprite | null = null;
  private idleFrame = 0;
  private pad = 16;
  /** A tap on the cat plays the scratch pose, even while it is on the move. */
  private scratchTicks = 0;

  place(width: number, height: number, pad: number) {
    this.pad = pad;
    if (this.placed) {
      // Keep the cat where it is when the layout or tab state changes.
      return;
    }
    this.x = clamp(width * 0.62, pad, width - pad);
    this.y = clamp(height * 0.82, pad, height - pad);
    this.placed = true;
  }

  /** A tap on the cat wakes it and plays a short scratch. */
  pet() {
    this.scratchTicks = 12;
    this.idleAnimation = null;
    this.idleFrame = 0;
    this.idleTime = 0;
  }

  private set(name: KittenSprite, frame: number) {
    this.sprite = name;
    this.frame = frame;
  }

  tick(input: TickInput) {
    const pad = this.pad;

    if (!this.placed) {
      this.place(input.width, input.height, pad);
    }

    this.ticks += 1;

    if (this.scratchTicks > 0) {
      this.scratchTicks -= 1;
      this.set("scratchSelf", 12 - this.scratchTicks);
      return;
    }

    // Anchored (touch) screens keep the cat where it is.
    const targetX = input.anchored ? this.x : clamp(input.pointerX, pad, input.width - pad);
    const targetY = input.anchored ? this.y : clamp(input.pointerY, pad, input.height - pad);

    const diffX = this.x - targetX;
    const diffY = this.y - targetY;
    const distance = Math.sqrt(diffX ** 2 + diffY ** 2);

    if (distance < KITTEN_SPEED || distance < KITTEN_STOP) {
      this.idle();
      return;
    }

    this.idleAnimation = null;
    this.idleFrame = 0;

    // Crouch first after a rest, then run.
    if (this.idleTime > 1) {
      this.set("alert", 0);
      this.idleTime = Math.min(this.idleTime, 7);
      this.idleTime -= 1;
      return;
    }

    let direction = "";
    if (diffY / distance > 0.5) direction += "N";
    if (diffY / distance < -0.5) direction += "S";
    if (diffX / distance > 0.5) direction += "W";
    if (diffX / distance < -0.5) direction += "E";
    this.set((direction || "idle") as KittenSprite, this.ticks);

    this.x = clamp(this.x - (diffX / distance) * KITTEN_SPEED, pad, input.width - pad);
    this.y = clamp(this.y - (diffY / distance) * KITTEN_SPEED, pad, input.height - pad);
  }

  private idle() {
    this.idleTime += 1;

    // Roughly once every 20 seconds of rest: scratch or sleep.
    if (this.idleTime > 10 && this.idleAnimation === null && Math.random() * 200 < 1) {
      const options: KittenSprite[] = ["sleeping", "scratchSelf"];
      if (this.x < this.pad * 2) options.push("scratchWallW");
      if (this.y < this.pad * 2) options.push("scratchWallN");
      if (this.x > window.innerWidth - this.pad * 2) options.push("scratchWallE");
      if (this.y > window.innerHeight - this.pad * 2) options.push("scratchWallS");
      this.idleAnimation = options[Math.floor(Math.random() * options.length)];
    }

    switch (this.idleAnimation) {
      case "sleeping":
        if (this.idleFrame < 8) {
          this.set("tired", 0);
          break;
        }
        this.set("sleeping", Math.floor(this.idleFrame / 4));
        if (this.idleFrame > 192) {
          this.resetIdle();
        }
        break;
      case "scratchWallN":
      case "scratchWallS":
      case "scratchWallE":
      case "scratchWallW":
      case "scratchSelf":
        this.set(this.idleAnimation, this.idleFrame);
        if (this.idleFrame > 9) {
          this.resetIdle();
        }
        break;
      default:
        this.set("idle", 0);
        return;
    }

    this.idleFrame += 1;
  }

  private resetIdle() {
    this.idleAnimation = null;
    this.idleFrame = 0;
  }
}

/** One shared brain: the page shows exactly one cat. */
export const kittenBrain = new KittenBrain();

/** Latest pointer position in viewport pixels, kept outside React. */
export const kittenPointer = {
  x: 0,
  y: 0,
  seen: false,
};

/** Adds the single pointer listener used by both the brain and the tap check. */
export function trackKittenPointer() {
  const onMove = (event: PointerEvent) => {
    kittenPointer.x = event.clientX;
    kittenPointer.y = event.clientY;
    kittenPointer.seen = true;
  };

  window.addEventListener("pointermove", onMove, { passive: true });
  return () => window.removeEventListener("pointermove", onMove);
}
