/**
 * Carton: a package box with its four flaps, and a studded building brick
 * inside. The pointer's height says how far the box is open: the flaps swing
 * back, the outer pair ahead of the inner one, and then the brick rises out for
 * anyone to take. The slider is how far it rises.
 */
import { HL } from "../kernel";

const {
  Cam, circ, clamp, facing, fillet, fit, hull, lerp, mk, open, poly, prism, proj, rad, ringAt, rings, rrect, run, seg, spring, stepS, pointer, put, register, disposer, solid,
} = HL;

const W = 84, H = 46, L = 41, T = 2.4, REST = 0.76;
/** The brick: where it starts, how wide and tall it is, and its studs. */
const A = 20, B = W - A, FLOOR = 5, TALL = 30, STUD = 4.5;

/** The angle of a flap, 0 lying shut and 180 flat outwards. Inner flaps wait for the outer ones; near ones fold further, clear of the view. */
const angle = (o, inner, near) => lerp(inner ? 0 : 2, near ? 212 : 128, clamp((o - (inner ? 0.14 : 0)) / 0.74, 0, 1));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.5);
  fit(C, [[0, 0, 0], [W, W, 0], [W + 35, 0, H - 22], [0, W + 35, H - 22], [A, A, H + 40]], 200, 166);
  const P = proj(C), front = facing(C);
  let rise = value;

  // the far half: the body, the rim's inner edge, and the inside corner
  const outer = rrect(0, 0, W, W, 4, 6), inner = rrect(T, T, W - T, W - T, 2, 6);
  mk("path", { class: "sil", d: poly(hull(ringAt(P, outer, 0).concat(ringAt(P, outer, H)))) }, svg);
  mk("path", { class: "nf", d: poly(ringAt(P, inner, H)) }, svg);

  // flaps: hinged on x = 0, x = W, y = 0 and y = W; the y pair closes on top
  const flaps = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([onY, near]) => {
    const g = mk("g", {}, svg);
    return { g, onY, near, under: mk("path", { class: "lo" }, g), face: mk("path", { class: "sil" }, g), score: mk("path", { class: "nf lo" }, g) };
  });
  const shape = fillet([[2, 0], [W - 2, 0], [W - 2, L], [2, L]], [0.6, 0.6, 6, 6]);

  const brick = mk("g", {}, svg);
  const block = solid(brick);
  put(block, prism(P, front, ...rings(A, A, B, B, 5, 1.6), 0, TALL));
  for (const [x, y] of [[33, 33], [51, 33], [33, 51], [51, 51]]) {
    const at = (u, v, z) => P(x + u, y + v, z), ring = circ(6, 24);
    mk("path", { d: poly(hull(ringAt(at, ring, TALL).concat(ringAt(at, ring, TALL + STUD)))) }, brick);
    mk("path", { class: "nf lo", d: open(ringAt(at, run(circ(4.8, 24), front), TALL + STUD)) }, brick);
  }

  // the near half, one opaque piece that hides what is still inside
  const wall = mk("g", {}, svg);
  const LR = (p) => (p[0][0] <= p[p.length - 1][0] ? p : p.slice().reverse());
  const iF = LR(ringAt(P, run(inner, front), H)), oT = LR(ringAt(P, run(outer, front), H)), oB = LR(ringAt(P, run(outer, front), 0));
  mk("path", { class: "fo", d: poly([...iF, oT[oT.length - 1], ...oB.slice().reverse(), oT[0]]) }, wall);
  mk("path", { class: "nf lo", d: open(oT) }, wall);
  mk("path", { class: "nf", d: open(iF) }, wall);
  mk("path", { class: "nf sil", d: open([oT[0], ...oB, oT[oT.length - 1]]) }, wall);

  const up = P(0, 0, 0)[1] - P(0, 0, 1)[1];
  const lid = spring(REST);
  let order = "", drawn = "";

  function draw() {
    const o = lid.x, key = `${o} ${rise}`;
    if (key === drawn) return;
    drawn = key;
    const back = [], over = [];
    for (const f of flaps) {
      const a = rad(angle(o, !f.onY, f.near)), c = Math.cos(a), s = Math.sin(a);
      const at = (t, v, n) => {
        const d = v * c + n * s, across = f.near ? W - d : d, z = H + v * s - n * c;
        return f.onY ? P(t, across, z) : P(across, t, z);
      };
      f.under.setAttribute("d", poly(shape.map(([t, v]) => at(t, v, 1.4))));
      f.face.setAttribute("d", poly(shape.map(([t, v]) => at(t, v, 0))));
      f.score.setAttribute("d", seg(at(5, 4, 0), at(W - 5, 4, 0)));
      // a far flap past upright stands behind the brick; every other one is over it
      (!f.near && c < 0 ? back : over).push(f.g);
    }
    const next = back.length + (flaps[0].g === back[0] ? "x" : "y");
    if (next !== order) { order = next; svg.append(...back, brick, wall, ...over); }
    brick.setAttribute("transform", `translate(0 ${(-(FLOOR + rise * clamp((o - 0.42) / 0.58, 0, 1)) * up).toFixed(2)})`);
  }

  const loop = register(stage, (dt) => { const m = stepS(lid, dt); draw(); return m; });
  bag.add(loop.unregister);

  // what is on offer is bright: the brick, or the lid while the box is shut
  function to(o, name) {
    lid.t = o;
    block.sil.classList.toggle("hi", o >= 0.35);
    flaps[3].face.classList.toggle("hi", o < 0.35);
    read.textContent = name;
    loop.wake();
  }
  to(REST, "rest");

  bag.add(pointer(stage, {
    move: ([, y]) => { const o = clamp((240 - y) / 150, 0, 1); to(o, o < 0.05 ? "shut" : `open ${Math.round(o * 100)}`); },
    leave: () => to(REST, "rest"),
  }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { rise = v; loop.wake(); }, destroy: bag.dispose };
}

export const carton = {
  name: "carton",
  means: "A package box opens as the pointer climbs, and the building brick inside rises out for anyone to take.",
  rules: [1, 3, 5, 6],
  range: [26, 38, 48],
  tour: [[200, 250], [200, 170], [200, 85], null],
  mount,
};
