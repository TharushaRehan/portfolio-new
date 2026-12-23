/**
 * Barge: four small barges, each in a lane of its own and each carrying one
 * container. A line runs from every barge back to the tag it left from on the
 * quay. The lane under the pointer sails out, its line and its load bright, and
 * its neighbours drift, staggered from it. The slider is how far it sails.
 */
import { HL } from "../kernel";

const {
  Cam, clamp, facing, fillet, fit, hull, mk, open, poly, prism, proj, rings, seg, unproj, tween, tset, tval, tdone, pointer, put, register, disposer, solid,
} = HL;

const N = 4, PITCH = 32, Y0 = 18, QUAY = 26, QH = 10, START = 32, L = 46, B = 10, DECK = 7, STEP = 50;
/** How far each barge is out at rest: they leave when they are ready, not together. */
const REST = [40, 12, 74, 26], HOME = 2;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.34);
  fit(C, [[0, 0, 0], [START + L + 98, 0, 0], [START + L + 98, 132, 0], [0, 132, 0], [0, 0, QH + 8]], 200, 162);
  const P = proj(C), front = facing(C);
  let trip = value, act = -1;

  put(solid(svg), prism(P, front, ...rings(0, 0, QUAY, 132, 6, 1.8), 0, QH));
  const lanes = REST.map((rest, i) => {
    const y = Y0 + i * PITCH;
    mk("path", { class: "nf dash", d: seg(P(QUAY + 2, y, 0), P(START + L + 98, y, 0)) }, svg);
    const tag = solid(svg), line = mk("path", { class: "nf" }, svg), g = mk("g", {}, svg);
    put(tag, prism(P, front, ...rings(6, y - 8, 18, y + 8, 3, 1), QH, QH + 4));

    const outline = (b) => fillet([[b, y - B + b], [L - 13, y - B + b], [L - b * 1.5, y], [L - 13, y + B - b], [b, y + B - b]], [3, 8, 3, 8, 3], 5);
    const at = (pts, z) => pts.map(([u, v]) => P(START + u, v, z));
    mk("path", { class: "sil", d: poly(hull(at(outline(0), DECK).concat(at(outline(2.5), 0)))) }, g);
    mk("path", { class: "nf lo", d: poly(at(outline(1.8), DECK)) }, g);
    const box = (x0, x1, w, z1, r) => { const s = solid(g); put(s, prism(P, front, ...rings(START + x0, y - w, START + x1, y + w, r, 0.9), DECK, z1)); return s; };
    box(3, 10, 6, DECK + 14, 2);
    const load = box(13, 33, 7.5, DECK + 13, 1.4);
    mk("path", { class: "nf lo", d: [4, 8, 12, 16].map((u) => seg(P(START + 13 + u, y + 7.5, DECK + 3), P(START + 13 + u, y + 7.5, DECK + 10))).join("") }, g);
    return { y, rest, tag, line, g, load, x: tween(rest), drawn: NaN };
  });

  const o = P(0, 0, 0), a1 = P(1, 0, 0), dx = a1[0] - o[0], dy = a1[1] - o[1];
  const R = register(stage, (_dt, now) => {
    let moving = false;
    for (const l of lanes) {
      const x = tval(l.x, now);
      if (!tdone(l.x, now)) moving = true;
      if (x === l.drawn) continue;
      l.drawn = x;
      l.g.setAttribute("transform", `translate(${(dx * x).toFixed(2)} ${(dy * x).toFixed(2)})`);
      // from the tag, over the edge of the quay, and along the water to the stern
      l.line.setAttribute("d", open([P(18, l.y, QH), P(QUAY, l.y, QH), P(QUAY, l.y, 0), P(START + x + 2, l.y, 0)]));
    }
    return moving;
  });
  bag.add(R.unregister);

  /** Sends the barge in lane a out; -1 puts them all back where they were. */
  function sail(a) {
    const from = a >= 0 ? a : act >= 0 ? act : HOME, now = performance.now();
    act = a;
    lanes.forEach((l, i) => {
      const d = Math.abs(i - from), on = i === (a < 0 ? HOME : a);
      tset(l.x, a < 0 ? l.rest : d === 0 ? trip : l.rest * (d === 1 ? 0.55 : 0.8), now, d * STEP);
      for (const el of [l.tag.sil, l.line, l.load.sil]) el.classList.toggle("hi", on);
    });
    read.textContent = a < 0 ? "rest" : `lane ${a + 1}`;
    R.wake();
  }
  sail(-1);

  bag.add(pointer(stage, {
    move: (p) => { const a = clamp(Math.round((unproj(C, p[0], p[1], 0)[1] - Y0) / PITCH), 0, N - 1); if (a !== act) sail(a); },
    leave: () => sail(-1),
  }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { trip = v; if (act >= 0) sail(act); }, destroy: bag.dispose };
}

export const barge = {
  name: "barge",
  means: "Small barges, one container each, sail out in lanes of their own, each with a line back to where it started.",
  rules: [1, 2, 4, 10],
  range: [78, 88, 98],
  tour: [[247, 151], [156, 196], [217, 166], null],
  mount,
};
