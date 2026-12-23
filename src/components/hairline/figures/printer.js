/**
 * Printer: a gantry over a bed, printing a vase in layers. The pointer's height
 * says how far to build, and the machine lays layers up to it, the head sweeping
 * as it climbs. A dashed outline shows the finished shape. The slider is how
 * wide the head sweeps.
 */
import { HL } from "../kernel";

const {
  Cam, clamp, facing, fit, hull, mk, poly, prism, proj, ringAt, rings, rrect, spring, stepS, pointer, put, register, disposer, solid,
} = HL;

const N = 11, LH = 5.4, TOP = 92, REST = 6, MID = 55;
/** Half the width of layer k: a foot, a belly, a neck and a lip. */
const HALF = [19, 23, 26, 27.5, 27.5, 26, 23, 19.5, 17, 17, 19.5];

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.5);
  fit(C, [[0, 0, -8], [110, 110, -8], [110, 0, -8], [0, 110, -8], [4, MID, TOP]], 200, 164);
  const P = proj(C), front = facing(C);
  const box = (x0, y0, x1, y1, z0, z1, r, b, el) => put(el, prism(P, front, ...rings(x0, y0, x1, y1, r, b), z0, z1));
  let sweep = value;

  box(0, 0, 110, 110, -8, 0, 9, 2, solid(svg));
  box(12, 12, 98, 98, 0, 1.5, 5, 1.5, solid(svg));
  box(1, 50, 9, 60, 0, TOP, 2.5, 1, solid(svg));

  const layers = HALF.map((h) => [rrect(MID - h, MID - h, MID + h, MID + h, h * 0.62, 8), rrect(MID - h + 1.4, MID - h + 1.4, MID + h - 1.4, MID + h - 1.4, h * 0.6, 8)]);
  // the finished shape, dashed, behind what is already printed
  mk("path", { class: "nf dash", d: poly(hull(layers.flatMap(([r], k) => ringAt(P, r, 1.5 + (k + 1) * LH)))) }, svg);
  const prints = layers.map(([ring, inner]) => ({ ring, inner, el: solid(svg) }));

  box(101, 50, 109, 60, 0, TOP, 2.5, 1, solid(svg));
  const bar = solid(svg), tip = mk("path", { class: "sil" }, svg), head = solid(svg);

  const level = spring(REST, { eps: 0.005 });
  const foot = P(MID, MID, 1.5)[1], rise = foot - P(MID, MID, 1.5 + LH)[1];

  function draw() {
    const n = level.x, z = 1.5 + n * LH, x = MID + sweep * Math.sin(n * Math.PI * 0.75);
    prints.forEach((p, k) => {
      const z0 = 1.5 + k * LH, on = n > k + 0.02;
      put(p.el, on ? prism(P, front, p.ring, p.inner, z0, Math.min(z0 + LH, z)) : { sil: "", crease: "" });
      p.el.sil.classList.toggle("hi", on && n <= k + 1.02);
    });
    box(0, 51, 110, 59, z + 13, z + 19, 2, 0.8, bar);
    const wide = rrect(x - 5, 58, x + 5, 68, 3), thin = rrect(x - 1.2, 61.8, x + 1.2, 64.2, 1);
    tip.setAttribute("d", poly(hull(ringAt(P, wide, z + 8).concat(ringAt(P, thin, z + 1)))));
    box(x - 9, 54, x + 9, 70, z + 8, z + 24, 3, 1.4, head);
  }

  const B = register(stage, (dt) => { const m = stepS(level, dt); draw(); return m; });
  bag.add(B.unregister);

  bag.add(pointer(stage, {
    move: ([, y]) => {
      level.t = clamp(Math.ceil((foot - y) / rise), 1, N);
      read.textContent = `layer ${String(level.t).padStart(2, "0")}`;
      B.wake();
    },
    leave: () => { level.t = REST; read.textContent = "rest"; B.wake(); },
  }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { sweep = v; B.wake(); }, destroy: bag.dispose };
}

export const printer = {
  name: "printer",
  means: "A machine builds a vase layer by layer, up to the height the pointer asks for.",
  rules: [3, 4, 6, 8],
  range: [4, 12, 20],
  tour: [[200, 150], [200, 205], [200, 115], null],
  mount,
};
