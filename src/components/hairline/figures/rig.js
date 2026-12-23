/**
 * Rig: a test rig with six plungers hung over six keys, two of them shut in
 * locked boxes. The plunger under the pointer comes down: an open key gives, a
 * locked one refuses, and the lamp in front lights when it has its answer. Its
 * neighbours dip, staggered outwards. The slider is that stagger, in ms.
 */
import { HL } from "../kernel";

const {
  Cam, facing, fit, flatDot, mk, place, prism, proj, rings, seg, tween, tset, tval, tdone, pointer, put, register, disposer, solid,
} = HL;

const N = 6, STEP = 21, X0 = 22, L = 149, D = 62, KEY = 9, DOWN = 4, BOX = 18, BEAM = 64;
const LOCKED = [1, 4];
/** Where each plunger's foot hangs at rest: one is already part of the way down. */
const REST = [38, 42, 26, 41, 35, 42], HOME = 2;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.5);
  fit(C, [[0, 0, -8], [L, D, -8], [L, 0, -8], [0, D, -8], [4, 26, BEAM + 13]], 200, 162);
  const P = proj(C), front = facing(C);
  const box = (el, x0, y0, x1, y1, z0, z1, r, b) => put(el, prism(P, front, ...rings(x0, y0, x1, y1, r, b), z0, z1));
  let stag = value, act = -1;

  box(solid(svg), 0, 0, L, D, -8, 0, 9, 2);
  box(solid(svg), 4, 21, 12, 33, 0, BEAM, 3, 1.1);
  const units = REST.map((rest, i) => {
    const x = X0 + i * STEP, key = solid(svg), lock = LOCKED.includes(i), top = lock ? BOX : KEY;
    if (lock) {
      // a locked box over the key: it never moves, and its keyhole faces out
      box(key, x - 9, 18, x + 9, 36, 0, BOX, 3.5, 1.3);
      place(mk("circle", { r: 1.7, class: "dot m" }, svg), P(x, 36, 10.5));
      mk("path", { class: "nf sil", d: seg(P(x, 36, 10), P(x, 36, 5.5)) }, svg);
    }
    const rod = solid(svg), foot = solid(svg), lamp = flatDot(svg, C, 2.2, "dot off");
    place(lamp, P(x, 50, 0));
    return { x, rest, lock, top, key, rod, foot, lamp, z: tween(rest), drawn: NaN };
  });
  box(solid(svg), L - 12, 21, L - 4, 33, 0, BEAM, 3, 1.1);
  box(solid(svg), 0, 18, L, 36, BEAM, BEAM + 13, 4, 1.6);

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const u of units) {
      const z = tval(u.z, now);
      if (!tdone(u.z, now)) moving = true;
      if (z === u.drawn) continue;
      u.drawn = z;
      // the lamp answers the key, not the pointer: it lights on contact
      u.lamp.classList.toggle("off", z > u.top + 0.4);
      if (!u.lock) box(u.key, u.x - 7.5, 19.5, u.x + 7.5, 34.5, 0, Math.min(KEY, z), 3.5, 1.2);
      box(u.rod, u.x - 2, 25, u.x + 2, 29, z + 5, BEAM, 1.6, 0.6);
      box(u.foot, u.x - 5.5, 21.5, u.x + 5.5, 32.5, z, z + 6, 3, 1.1);
    }
    return moving;
  });
  bag.add(B.unregister);

  /** Presses key a; -1 lets them all go. */
  function press(a) {
    const from = a >= 0 ? a : act >= 0 ? act : HOME, now = performance.now();
    act = a;
    units.forEach((u, i) => {
      const d = Math.abs(i - from), on = i === (a < 0 ? HOME : a);
      tset(u.z, a < 0 ? u.rest : d === 0 ? (u.lock ? BOX : DOWN) : Math.max(u.top + 4, u.rest - (d === 1 ? 14 : d === 2 ? 6 : 0)), now, d * stag);
      u.foot.sil.classList.toggle("hi", on);
    });
    read.textContent = a < 0 ? "rest" : `key ${a + 1}`;
    B.wake();
  }
  press(-1);

  // a single row: the key whose resting middle is nearest across the screen
  const mids = units.map((u) => P(u.x, 27, KEY)[0]);
  bag.add(pointer(stage, {
    move: ([x]) => { const a = mids.reduce((b, m, i) => (Math.abs(m - x) < Math.abs(mids[b] - x) ? i : b), 0); if (a !== act) press(a); },
    leave: () => press(-1),
  }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { stag = v; }, destroy: bag.dispose };
}

export const rig = {
  name: "rig",
  means: "A test rig over six keys: an open key gives, a locked one refuses, and each answer lights its lamp.",
  rules: [1, 2, 4, 8],
  range: [0, 45, 90],
  tour: [[215, 187], [171, 157], [260, 213], null],
  mount,
};
