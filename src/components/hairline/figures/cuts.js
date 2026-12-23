/**
 * Cuts: one big block on a tray, already cut into nine uneven pieces. The piece
 * under the pointer lifts out and its neighbours loosen, staggered outwards.
 * The slider is how far a piece lifts.
 */
import { HL } from "../kernel";

const {
  Cam, facing, fit, prism, proj, rings, unproj, tween, tset, tval, tdone, pointer, put, register, disposer, solid,
} = HL;

const XS = [0, 40, 68, 108], YS = [0, 30, 72, 108], H = 34, GAP = 1.6, STEP = 45;
/** Rest lifts: one piece is already on its way out. */
const REST = [[3, 0, 18], [0, 5, 2], [4, 0, 0]];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.62);
  fit(C, [[-8, -8, -6], [116, 116, -6], [116, -8, -6], [-8, 116, -6], [0, 0, H + 34]], 200, 162);
  const P = proj(C), front = facing(C);
  let lift = value, act = null;

  const [tr, ti] = rings(-8, -8, 116, 116, 10, 2);
  put(solid(svg), prism(P, front, tr, ti, -6, 0));

  const cuts = [];
  for (let s = 0; s <= 4; s++) for (let i = 0; i < 3; i++) {
    const j = s - i;
    if (j < 0 || j > 2) continue;
    const x0 = XS[i] + GAP, x1 = XS[i + 1] - GAP, y0 = YS[j] + GAP, y1 = YS[j + 1] - GAP;
    const [ring, inner] = rings(x0, y0, x1, y1, 4, 1.5);
    cuts.push({ i, j, x0, x1, y0, y1, ring, inner, z: tween(REST[i][j]), drawn: NaN, el: solid(svg) });
  }
  const loose = cuts.find((c) => c.i === 0 && c.j === 2);
  loose.el.sil.classList.add("hi");

  /** The piece whose top, in its rest pose, holds the point nearest its middle. */
  function hit([sx, sy]) {
    let best = null, near = 1.15;
    for (const c of cuts) {
      const [x, y] = unproj(C, sx, sy, H + REST[c.i][c.j]);
      const d = Math.max(Math.abs(2 * x - c.x0 - c.x1) / (c.x1 - c.x0), Math.abs(2 * y - c.y0 - c.y1) / (c.y1 - c.y0));
      if (d < near) { near = d; best = c; }
    }
    return best;
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const c of cuts) {
      const z = tval(c.z, now);
      if (!tdone(c.z, now)) moving = true;
      if (z === c.drawn) continue;
      c.drawn = z;
      put(c.el, prism(P, front, c.ring, c.inner, z, z + H));
    }
    return moving;
  });
  bag.add(B.unregister);

  function aim(next) {
    const from = next || act || loose, now = performance.now();
    act = next;
    for (const c of cuts) {
      const d = Math.abs(c.i - from.i) + Math.abs(c.j - from.j);
      tset(c.z, next ? lift * [1, 0.3, 0.1, 0, 0][d] : REST[c.i][c.j], now, d * STEP);
      c.el.sil.classList.toggle("hi", c === (next || loose));
    }
    read.textContent = next ? `piece ${next.j * 3 + next.i + 1}` : "rest";
    B.wake();
  }

  bag.add(pointer(stage, { move: (p) => { const c = hit(p); if (c !== act) aim(c); }, leave: () => aim(null) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { lift = v; if (act) aim(act); }, destroy: bag.dispose };
}

export const cuts = {
  name: "cuts",
  means: "A big block cut into small pieces: the one under the pointer lifts out and its neighbours loosen.",
  rules: [1, 2, 5, 9],
  range: [16, 26, 34],
  tour: [[200, 100], [128, 150], [262, 146], null],
  mount,
};
