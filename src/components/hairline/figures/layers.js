/**
 * Layers: an app taken apart into the three plates it stands on. The screen is
 * on top, the services under it, one of them locked, and the database at the bottom. The plate under
 * the pointer turns bright and the ones above it lift clear, staggered from it.
 * The slider is how far they part.
 */
import { HL } from "../kernel";

const {
  Cam, circ, facing, fit, hull, mk, open, poly, prism, proj, ringAt, rings, run, tween, tset, tval, tdone, pointer, put, register, disposer, solid,
} = HL;

const W = 104, G = 35, STEP = 60;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.42);
  fit(C, [[0, 0, -5], [W, W, -5], [W, 0, -5], [0, W, -5], [0, 0, 2 * G + 24]], 200, 162);
  const P = proj(C), front = facing(C);
  let part = value, act = -1;

  // the corners the plates came apart along, dashed, behind every plate
  const guide = mk("path", { class: "nf dash" }, svg);
  const box = (g, x0, y0, x1, y1, z0, z1, r, b) => { const s = solid(g); put(s, prism(P, front, ...rings(x0, y0, x1, y1, r, b), z0, z1)); return s; };

  const plates = [0, 1, 2].map((k) => {
    const g = mk("g", {}, svg);
    return { g, sil: box(g, 0, 0, W, W, -5, 0, 9, 2).sil, z: tween(k * G) };
  });

  // the database: two drums, each banded
  for (const [x, y, r, h] of [[36, 36, 19, 22], [74, 70, 15, 15]]) {
    const at = (u, v, z) => P(x + u, y + v, z), ring = circ(r, 48), lip = circ(r - 1.8, 48), g = plates[0].g;
    mk("path", { class: "sil", d: poly(hull(ringAt(at, ring, h).concat(ringAt(at, ring, 0)))) }, g);
    mk("path", { class: "nf lo", d: open(ringAt(at, run(lip, front), h)) }, g);
    for (let z = 7; z < h - 2; z += 7) mk("path", { class: "nf", d: open(ringAt(at, run(ring, front), z)) }, g);
  }
  // the services: blocks of uneven size on one board
  for (const [x0, y0, x1, y1, h] of [[14, 14, 48, 40, 11], [58, 14, 90, 52, 6], [14, 50, 48, 90, 6], [58, 62, 90, 90, 13]]) box(plates[1].g, x0, y0, x1, y1, 0, h, 4, 1.4);
  // the gate among them, by the front corner: a locked box, with its keyhole facing out
  mk("circle", { r: 1.8, class: "dot m", cx: P(74, 90, 8.5)[0], cy: P(74, 90, 8.5)[1] }, plates[1].g);
  mk("path", { class: "nf sil", d: open([P(74, 90, 8), P(74, 90, 3.5)]) }, plates[1].g);
  // the screen: a top bar, a picture, and lines beside and under it
  for (const [x0, y0, x1, y1, h] of [[12, 10, 92, 20, 1.6], [12, 28, 50, 66, 3], [58, 30, 92, 36, 1.2], [58, 43, 82, 49, 1.2], [58, 56, 90, 62, 1.2], [12, 76, 92, 90, 2]]) box(plates[2].g, x0, y0, x1, y1, 0, h, 3, 0.9);

  const up = P(0, 0, 0)[1] - P(0, 0, 1)[1];
  const B = register(stage, (_dt, now) => {
    let moving = false;
    const zs = plates.map((p) => { if (!tdone(p.z, now)) moving = true; return tval(p.z, now); });
    plates.forEach((p, k) => p.g.setAttribute("transform", `translate(0 ${(-zs[k] * up).toFixed(2)})`));
    guide.setAttribute("d", [[2.6, W - 2.6], [W - 2.6, 2.6]].map(([x, y]) => open([P(x, y, 0), P(x, y, zs[2])])).join(""));
    return moving;
  });
  bag.add(B.unregister);

  // each plate is picked by the middle of its resting place, which never moves
  const mids = [0, 1, 2].map((k) => P(W / 2, W / 2, k * G)[1]);
  function pick(a) {
    const from = a < 0 ? Math.max(act, 0) : a, now = performance.now();
    act = a;
    plates.forEach((p, k) => {
      tset(p.z, k * G + (a < 0 || k < a ? 0 : k > a ? part : part * 0.3), now, Math.abs(k - from) * STEP);
      p.sil.classList.toggle("hi", k === (a < 0 ? 2 : a));
    });
    read.textContent = a < 0 ? "rest" : ["data", "services", "screen"][a];
    B.wake();
  }
  pick(-1);

  bag.add(pointer(stage, {
    move: ([, y]) => { const a = mids.reduce((b, m, k) => (Math.abs(m - y) < Math.abs(mids[b] - y) ? k : b), 0); if (a !== act) pick(a); },
    leave: () => pick(-1),
  }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { part = v; pick(act); }, destroy: bag.dispose };
}

export const layers = {
  name: "layers",
  means: "An app taken apart into screen, services and database: the layer under the pointer opens up.",
  rules: [1, 2, 6, 9],
  range: [8, 16, 24],
  tour: [[200, 205], [200, 160], [200, 112], null],
  mount,
};
