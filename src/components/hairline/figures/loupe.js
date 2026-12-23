/**
 * Loupe: a lens on a handle over a page of raised lines. The lens follows the
 * pointer, the line under it turns bright, and the lines rise as it nears. At
 * rest it waits on one line. The slider is how far the rise reaches, in lines.
 */
import { HL } from "../kernel";

const {
  Cam, circ, clamp, facing, fit, hull, mk, open, poly, prism, proj, ringAt, rings, run, unproj, spring, stepS, pointer, put, register, disposer, solid,
} = HL;

const W = 124, D = 112, ROW = 12.4, Z = 24, R = 23, HOLE = 19;
/** Each line's runs, [from, to] along the page: indented and uneven, as code is. */
const ROWS = [[[10, 44], [50, 78]], [[20, 62]], [[20, 36], [42, 98]], [[30, 84]], [[30, 58], [64, 110]], [[20, 48]], [[10, 30], [36, 70]], [[10, 92]]];
const HOME = [80, 85];
/** A ring turned an eighth, so the handle runs across the screen and never along a line of the page. */
const turn = (ring) => ring.map((q) => ({ u: (q.u + q.v) * Math.SQRT1_2, v: (q.v - q.u) * Math.SQRT1_2, nu: (q.nu + q.nv) * Math.SQRT1_2, nv: (q.nv - q.nu) * Math.SQRT1_2 }));

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.72);
  fit(C, [[0, 0, -4], [W, D, -4], [W, 0, -4], [0, D, -4], [0, 0, 12]], 196, 164);
  const P = proj(C), front = facing(C);
  let reach = value;

  put(solid(svg), prism(P, front, ...rings(0, 0, W, D, 7, 1.8), -4, 0));
  const yOf = (j) => 12.6 + j * ROW;
  const rows = ROWS.map((runs, j) => ({
    y: yOf(j), h: spring(1), drawn: NaN,
    bars: runs.map(([a, b]) => ({ rr: rings(a, yOf(j) - 2.6, b, yOf(j) + 2.6, 2.4, 0.9), el: solid(svg) })),
  }));

  const handle = solid(svg), rim = mk("path", { class: "sil" }, svg), wall = mk("path", { class: "nf lo" }, svg);
  const grip = rings(R - 2, -3.6, R + 32, 3.6, 3.4, 1.2).map(turn);
  const outer = circ(R, 56), hole = circ(HOLE, 56);
  const sx = spring(HOME[0]), sy = spring(HOME[1]);

  function drawLens() {
    const at = (u, v, z) => P(sx.x + u, sy.x + v, z);
    put(handle, prism(at, front, ...grip, Z, Z + 5));
    // the hole runs the other way round, so the page shows through it
    rim.setAttribute("d", poly(hull(ringAt(at, outer, Z).concat(ringAt(at, outer, Z + 4)))) + poly(ringAt(at, hole, Z + 4).reverse()));
    wall.setAttribute("d", open(ringAt(at, run(hole, (q) => !front(q)), Z + 1)));
  }

  const B = register(stage, (dt) => {
    let m = false;
    for (const r of rows) {
      if (stepS(r.h, dt)) m = true;
      if (r.h.x === r.drawn) continue;
      r.drawn = r.h.x;
      for (const b of r.bars) put(b.el, prism(P, front, ...b.rr, 0, Math.max(0.4, r.h.x)));
    }
    if (stepS(sx, dt)) m = true;
    if (stepS(sy, dt)) m = true;
    drawLens();
    return m;
  });
  bag.add(B.unregister);

  /** Reads the line at page height y: the nearest one is bright, and the rise falls off to a floor. */
  function look(y) {
    const a = clamp(Math.round((y - yOf(0)) / ROW), 0, rows.length - 1);
    rows.forEach((r, j) => {
      r.h.t = 1 + 5 * Math.max(0, 1 - Math.abs(r.y - y) / (reach * ROW));
      for (const b of r.bars) b.el.sil.classList.toggle("hi", j === a);
    });
    B.wake();
    return a + 1;
  }
  /** The page point seen through the middle of the lens when it stands at (x, y). */
  const under = (x, y) => unproj(C, ...P(x, y, Z), 0)[1];
  let y = under(...HOME);

  bag.add(pointer(stage, {
    move: (p) => {
      const [lx, ly] = unproj(C, p[0], p[1], Z);
      sx.t = clamp(lx, 46, W + 12); sy.t = clamp(ly, 42, D + 18);
      y = under(sx.t, sy.t);
      read.textContent = `line ${look(y)}`;
    },
    leave: () => { [sx.t, sy.t] = HOME; y = under(...HOME); look(y); read.textContent = "rest"; },
  }));
  look(y);
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { reach = v; look(y); }, destroy: bag.dispose };
}

export const loupe = {
  name: "loupe",
  means: "A lens passes over a page of lines, and the line under it stands up to be read.",
  rules: [3, 4, 8, 10],
  range: [1.2, 2.2, 3.5],
  tour: [[232, 150], [162, 161], [137, 192], null],
  mount,
};
