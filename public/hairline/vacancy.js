/**
 * Vacancy: three timber A-frames on a ground plate, pines behind. The cabin
 * under the pointer lifts its roof off its deck and shows the floor inside,
 * bare: nobody is booked in. Its neighbours stir a little, later the farther
 * they are. The read-out names the cabin and its guests, none. The slider is
 * how far the roof lifts, in world units.
 *
 * The pattern: discrete items. Tweens, a stagger by distance, and a hit test
 * on each cabin's resting screen box, so a lifting roof cannot flip the choice.
 */
const {
  Cam, fit, proj, facing, rrect, rings, prism, ringAt, run, hull, poly, open, seg,
  tween, tset, tval, tdone, disposer, mk, solid, put, register, pointer,
} = HL;

const PLATE = [-74, -52, 78, 34], PT = 4, PR = 10, WH = 4, EAVE = 2, LIFT_MAX = 20;
const CABINS = [
  { x: -47, w: 22, d: 26, h: 22 },
  { x: 0, w: 32, d: 36, h: 33 },
  { x: 47, w: 26, d: 30, h: 26 },
];
const TREES = [
  { x: -30, y: -42, s: 1 },
  { x: 24, y: -44, s: 0.86 },
  { x: 68, y: -36, s: 0.7 },
];

/** A solid whose top is smaller than its foot: the hull of two rings, and the crease of the top. */
function taper(P, front, foot, top, inner, z0, z1) {
  return {
    sil: poly(hull(ringAt(P, foot, z0).concat(ringAt(P, top, z1)))),
    crease: open(ringAt(P, run(inner, front), z1)),
  };
}

/** A pine: a short trunk and two tapering tiers. */
function pine(g, P, front, { x, y, s }) {
  const ring = (R, n = 4) => rrect(x - R, y - R, x + R, y + R, R, n);
  put(solid(g), prism(P, front, ring(1.6), ring(0.9), 0, 5 * s));
  for (const [z0, z1, R] of [[5, 22, 10], [15, 32, 7]]) {
    put(solid(g), taper(P, front, ring(R * s, 5), ring(0.6 * s), ring(0.3 * s), z0 * s, z1 * s));
  }
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let reach = value;

  const C = Cam(45, 0.5, 1.5);
  fit(C, [
    [PLATE[0], PLATE[1], -PT], [PLATE[2], PLATE[3], -PT], [PLATE[2], PLATE[1], 0], [PLATE[0], PLATE[3], 0],
    [0, -18, WH + 33 + LIFT_MAX], [-30, -42, 32],
  ], 200, 170);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [pRing, pInner] = rings(PLATE[0], PLATE[1], PLATE[2], PLATE[3], PR, 1.8);
  put(solid(g), prism(P, front, pRing, pInner, -PT, 0));

  // back to front: everything on the plate, by ascending x + y
  const items = [
    ...TREES.map((t) => ({ k: t.x + t.y, t })),
    ...CABINS.map((c, i) => ({ k: c.x, c, i })),
  ].sort((a, b) => a.k - b.k);

  const cabins = [];
  for (const it of items) {
    if (it.t) { pine(mk("g", {}, g), P, front, it.t); continue; }
    const { x, w, d, h } = it.c, grp = mk("g", {}, g);
    const [bRing, bInner] = rings(x - w / 2 - EAVE, -d / 2 - EAVE, x + w / 2 + EAVE, d / 2 + EAVE, 3, 1.4);
    put(solid(grp), prism(P, front, bRing, bInner, 0, WH));
    const floor = mk("path", { class: "nf lo", d: poly(ringAt(P, bInner, WH)) }, grp);
    const guides = mk("path", { class: "nf dash" }, grp);
    const roof = solid(grp);
    const gable = mk("path", { class: "nf lo" }, grp);
    const door = mk("path", { class: "nf" }, grp);
    cabins[it.i] = { ...it.c, roof, gable, door, guides, floor, z: tween(0), last: -1 };
  }

  /** Cabin c with its roof lifted by z. Skips the write when nothing changed. */
  function draw(c, z) {
    if (Math.abs(z - c.last) < 0.01) return;
    c.last = z;
    const { x, w, d, h } = c, z0 = WH + z, z1 = WH + h + z;
    const foot = rrect(x - w / 2, -d / 2, x + w / 2, d / 2, 2, 4);
    const top = rrect(x - 0.8, -d / 2 + 0.4, x + 0.8, d / 2 - 0.4, 0.8, 2);
    put(c.roof, { sil: poly(hull(ringAt(P, foot, z0).concat(ringAt(P, top, z1)))), crease: "" });
    c.gable.setAttribute("d", seg(P(x + w / 2, d / 2, z0), P(x, d / 2 - 0.4, z1)));
    const dw = w * 0.16, dh = h * 0.36;
    c.door.setAttribute("d", poly(rrect(x - dw, 0.5, x + dw, dh, dw * 0.9, 4).map((q) => P(q.u, d / 2, z0 + q.v))));
    c.guides.setAttribute("d", z < 0.5 ? "" : [[x - w / 2, d / 2], [x + w / 2, d / 2], [x + w / 2, -d / 2]]
      .map(([u, v]) => seg(P(u, v, WH), P(u, v, z0))).join(""));
  }

  // hit boxes: each cabin's resting screen box, raised by the farthest lift. They never move.
  const boxes = cabins.map(({ x, w, d, h }) => {
    const pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].flatMap(([a, b]) =>
      [P(x + a * (w / 2 + EAVE), b * (d / 2 + EAVE), 0), P(x, b * d / 2, WH + h + LIFT_MAX)]);
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), cx: P(x, 0, WH)[0] };
  });
  function hit([px, py]) {
    let best = -1, dist = Infinity;
    boxes.forEach((b, i) => {
      if (px < b.x0 || px > b.x1 || py < b.y0 || py > b.y1) return;
      const dd = Math.abs(px - b.cx);
      if (dd < dist) { dist = dd; best = i; }
    });
    return best;
  }

  const L = register(stage, (_dt, now) => {
    let moving = false;
    cabins.forEach((c) => { draw(c, tval(c.z, now)); if (!tdone(c.z, now)) moving = true; });
    return moving;
  });
  bag.add(L.unregister);

  const REST_MARK = 1;
  cabins[REST_MARK].door.classList.add("hi");
  let act = -1;
  function setActive(a, force) {
    if (a === act && !force) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    cabins.forEach((c, i) => {
      const z = a < 0 ? 0 : i === a ? reach : reach * 0.18;
      tset(c.z, z, now, from < 0 ? 0 : Math.abs(i - from) * 45);
      c.roof.sil.classList.toggle("hi", i === a);
      c.door.classList.toggle("hi", a < 0 && i === REST_MARK);
    });
    read.textContent = a < 0 ? "rest" : `cabin ${a + 1} · 0`;
    L.wake();
  }

  cabins.forEach((c) => draw(c, 0));
  read.textContent = "rest";
  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { reach = v; if (act >= 0) setActive(act, true); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "vacancy",
  means: "Three timber cabins: the one under the pointer lifts its roof, and the floor inside is bare.",
  rules: [1, 4, 5, 9],
  range: [8, 14, 20],
  tour: [[150, 150], [205, 150], [262, 185], null],
  mount,
});
