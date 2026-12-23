/**
 * Loop: a round track with six stations, each a small model of the figure for
 * the step it stands for: plan, design, build, test, review, release. A cart
 * carries one block round it, back through the same steps. The station under the
 * pointer rises, the cart runs to it, and the station turns bright when the cart
 * arrives. The slider is how far a station rises.
 */
import { HL } from "../kernel";

const {
  Cam, circ, facing, fillet, fit, hull, mk, open, place, poly, prism, proj, ringAt, rings, run, seg, tween, tset, tval, tdone, pointer, put, register, disposer, solid,
} = HL;

const N = 6, R = 80, RAIL = 33, OUT = 62, TURN = (Math.PI * 2) / N, STEP = 50;
/** How tall each station's pad stands at rest. */
const REST = [6, 3, 5, 3, 4, 3];
/** Station k's angle: 0 is at the left, 1 and 2 behind the track, 3 at the right, 4 and 5 before it. */
const ang = (k) => Math.PI * 0.75 + k * TURN;

/** The six models, on a pad's top at z 0. `box` draws a solid, `at` is a point, `line` adds a path. */
const MODELS = [
  (box) => { box(-9, -9, -1, -1, 0, 8); box(1, -9, 9, -1, 0, 8); box(-9, 1, -1, 9, 4, 12); box(1, 1, 9, 9, 0, 8); },
  (box) => { box(-9, -9, 9, 9, 0, 2); box(-9, -9, 9, 9, 7, 9); box(-9, -9, 9, 9, 14, 16); },
  (box) => { box(-10, -2, -7, 2, 0, 19); box(-5, -5, 5, 5, 0, 4); box(-4, -4, 4, 4, 4, 8); box(7, -2, 10, 2, 0, 19); box(-10, -2, 10, 2, 12, 15); box(-3, 0, 3, 5, 10, 16); },
  (box, at, line, g) => { box(-8, -8, 8, 8, 0, 13); place(mk("circle", { r: 1.5, class: "dot m" }, g), at(0, 8, 8)); line("nf sil", seg(at(0, 8, 8), at(0, 8, 3.5))); },
  (box, at, line) => {
    box(-10, -10, 10, 10, 0, 1.6);
    line("nf", [-5, 0, 5].map((y) => seg(at(-6, y, 1.6), at(6, y, 1.6))).join(""));
    const ring = (r, z) => circ(r, 28).map((q) => at(q.u, q.v, z));
    line("nf sil", seg(at(4.6, -4.6, 9), at(11, -11, 9)));
    line("sil", poly(hull(ring(6.5, 8).concat(ring(6.5, 9.5)))) + poly(ring(4.8, 9.5).reverse()));
  },
  (box, at, line) => {
    const deck = (b) => fillet([[-11 + b, -5 + b], [5, -5 + b], [12 - b, 0], [5, 5 - b], [-11 + b, 5 - b]], [2, 4, 2, 4, 2]);
    line("sil", poly(hull(deck(0).map(([x, y]) => at(x, y, 4)).concat(deck(1.2).map(([x, y]) => at(x, y, 0))))));
    box(-9, -3, -5, 3, 4, 11); box(-4, -4, 5, 4, 4, 11);
  },
];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.72);
  fit(C, [[-R * 0.71, R * 0.71, 0], [R * 0.71, -R * 0.71, 0], [R * 0.71, R * 0.71, -7], [-OUT * 0.71, -OUT * 0.71, 24]], 200, 162);
  const P = proj(C), front = facing(C), up = P(0, 0, 0)[1] - P(0, 0, 1)[1];
  let rise = value, act = -1, goal = 0;

  const rim = circ(R, 72);
  mk("path", { class: "sil", d: poly(hull(ringAt(P, rim, 0).concat(ringAt(P, rim, -7)))) }, svg);
  mk("path", { class: "nf lo", d: open(ringAt(P, run(circ(R - 2, 72), front), 0)) }, svg);
  // the track: two rails, and the sleepers between them
  for (const r of [RAIL - 5, RAIL + 5]) mk("path", { class: "nf", d: poly(ringAt(P, circ(r, 72), 0)) }, svg);
  mk("path", { class: "nf lo", d: circ(1, 28).map((q) => seg(P(q.u * (RAIL - 3), q.v * (RAIL - 3), 0), P(q.u * (RAIL + 3), q.v * (RAIL + 3), 0))).join("") }, svg);

  function station(k) {
    const x = OUT * Math.cos(ang(k)), y = OUT * Math.sin(ang(k)), pad = solid(svg), g = mk("g", {}, svg);
    const at = (u, v, z) => P(x + u, y + v, z);
    const box = (x0, y0, x1, y1, z0, z1) => put(solid(g), prism(at, front, ...rings(x0, y0, x1, y1, 1.8, 0.8), z0, z1));
    MODELS[k](box, at, (cls, d) => mk("path", { class: cls, d }, g), g);
    return { k, x, y, pad, g, shape: rings(x - 13, y - 13, x + 13, y + 13, 5, 1.4), z: tween(REST[k]), drawn: NaN };
  }
  // back to front: the stations behind the track, the cart on it, the stations before it
  const stops = [1, 2, 0, 3].map(station), tray = solid(svg), load = solid(svg);
  stops.push(...[4, 5].map(station));
  load.sil.classList.add("hi");
  const turn = tween(0);

  const B = register(stage, (_dt, now) => {
    let moving = !tdone(turn, now);
    const t = tval(turn, now), a = ang(0) + t * TURN, x = RAIL * Math.cos(a), y = RAIL * Math.sin(a);
    put(tray, prism(P, front, ...rings(x - 8, y - 8, x + 8, y + 8, 4, 1.2), 1, 4));
    put(load, prism(P, front, ...rings(x - 5.5, y - 5.5, x + 5.5, y + 5.5, 2.4, 1), 4, 14));
    for (const s of stops) {
      // a station answers when the cart is there, not before
      s.pad.sil.classList.toggle("hi", s.k === act && Math.abs(t - goal) < 0.12);
      const z = tval(s.z, now);
      if (!tdone(s.z, now)) moving = true;
      if (z === s.drawn) continue;
      s.drawn = z;
      put(s.pad, prism(P, front, ...s.shape, 0, z));
      s.g.setAttribute("transform", `translate(0 ${(-z * up).toFixed(2)})`);
    }
    return moving;
  });
  bag.add(B.unregister);

  /** Calls the cart to station a, the short way round; -1 sends it back to the first. */
  function call(a) {
    const from = a >= 0 ? a : Math.max(act, 0), now = performance.now(), step = (((Math.max(a, 0) - goal) % N) + N) % N;
    act = a;
    goal += step > N / 2 ? step - N : step;
    tset(turn, goal, now, 0);
    for (const s of stops) {
      const d = Math.min((s.k - from + N) % N, (from - s.k + N) % N);
      tset(s.z, REST[s.k] + (a < 0 ? 0 : rise * ([1, 0.3, 0.1][d] ?? 0)), now, d * STEP);
    }
    read.textContent = a < 0 ? "rest" : ["plan", "design", "build", "test", "review", "release"][a];
    B.wake();
  }

  // the station whose resting place is nearest, on the ground, which never moves
  const mids = stops.map((s) => ({ k: s.k, p: P(s.x, s.y, 6) }));
  bag.add(pointer(stage, {
    move: ([x, y]) => {
      const far = ({ p }) => Math.hypot(p[0] - x, (p[1] - y) * 2), a = mids.reduce((b, m) => (far(m) < far(b) ? m : b)).k;
      if (a !== act) call(a);
    },
    leave: () => call(-1),
  }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { rise = v; if (act >= 0) call(act); }, destroy: bag.dispose };
}

export const loop = {
  name: "loop",
  means: "A cart carries one block round a loop, back through plan, design, build, test, review and release.",
  rules: [1, 2, 6, 8],
  range: [4, 7, 10],
  tour: [[93, 158], [147, 112], [253, 112], [307, 158], [253, 204], [147, 204], null],
  mount,
};
