const {
  Cam,
  facing,
  fit,
  pointer,
  prism,
  proj,
  put,
  rings,
  register,
  solid,
  tdone,
  tset,
  tval,
  tween,
  unproj,
  disposer,
} = HL;

const N = 4,
  CW = 30,
  GAP = 8,
  CD = 22,
  X0 = 0,
  Y0 = 0,
  CZ = 6,
  G0 = 14,
  W0 = 2.4;

function bay(i) {
  const x0 = X0 + i * (CW + GAP);
  return { x0: x0, x1: x0 + CW, y0: Y0, y1: Y0 + CD };
}

function mount(ref, value) {
  const stage = ref.stage,
    svg = ref.svg,
    read = ref.read;
  const bag = disposer();
  let rise = value;
  const last = bay(N - 1).x1;
  const canal = [X0 - 12, Y0 - 6, last + 12, Y0 + CD + 6];
  const C = Cam(45, 0.5, 2.2);
  fit(
    C,
    [
      [canal[0], canal[1], 0],
      [canal[2], canal[3], 0],
      [canal[2], canal[1], 0],
      [canal[0], canal[3], 0],
      [X0, Y0, CZ + G0 + 24],
      [last, Y0 + CD, CZ + G0 + 24],
    ],
    200,
    176,
  );
  const P = proj(C),
    front = facing(C);
  const g = HL.mk('g', {}, svg);
  const bed = rings(canal[0], canal[1], canal[2], canal[3], 7, 1.5);
  put(solid(g), prism(P, front, bed[0], bed[1], 0, CZ));

  const items = [];
  for (let i = 0; i < N; i++) {
    const b = bay(i);
    const water = rings(b.x0 + 2.2, b.y0 + 2.4, b.x1 - 6.4, b.y1 - 2.4, 2.2, 0.7);
    const gate = rings(b.x1 - 4.2, b.y0 - 1.2, b.x1 + 0.4, b.y1 + 1.2, 1.3, 0.55);
    items.push({
      b: b,
      water: water,
      gate: gate,
      wEl: solid(g),
      gEl: solid(g),
      wh: tween(W0),
      gh: tween(G0),
      dw: NaN,
      dg: NaN,
    });
  }

  function draw(it, wh, gh) {
    if (wh === it.dw && gh === it.dg) return;
    it.dw = wh;
    it.dg = gh;
    put(it.wEl, prism(P, front, it.water[0], it.water[1], CZ, CZ + wh));
    put(it.gEl, prism(P, front, it.gate[0], it.gate[1], CZ, CZ + gh));
  }

  const board = register(stage, function (_dt, now) {
    let moving = false;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      draw(it, tval(it.wh, now), tval(it.gh, now));
      if (!tdone(it.wh, now) || !tdone(it.gh, now)) moving = true;
    }
    return moving;
  });
  bag.add(board.unregister);

  function hit(p) {
    const w = unproj(C, p[0], p[1], CZ);
    if (w[1] < canal[1] || w[1] > canal[3]) return -1;
    for (let i = 0; i < N; i++) {
      const b = items[i].b;
      if (w[0] >= b.x0 - GAP / 2 && w[0] <= b.x1 + GAP / 2) return i;
    }
    return -1;
  }

  let act = -1;
  function choose(a) {
    if (a === act) return;
    const now = performance.now();
    act = a;
    for (let i = 0; i < items.length; i++) {
      const on = i === a;
      tset(items[i].wh, on ? W0 + rise * 0.42 : W0, now, 0);
      tset(items[i].gh, on ? G0 + rise : G0, now, 0);
      items[i].gEl.sil.classList.toggle('hi', on);
    }
    read.textContent = a < 0 ? 'rest' : '0' + String(a + 1);
    board.wake();
  }

  bag.add(
    pointer(stage, {
      move: function (p) {
        choose(hit(p));
      },
      leave: function () {
        choose(-1);
      },
    }),
  );
  bag.add(function () {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
  });
  read.textContent = 'rest';
  return {
    set: function (v) {
      rise = v;
      if (act < 0) return;
      const now = performance.now();
      tset(items[act].wh, W0 + rise * 0.42, now, 0);
      tset(items[act].gh, G0 + rise, now, 0);
      board.wake();
    },
    destroy: bag.dispose,
  };
}

hairline({
  name: 'locks',
  means: '四段闸室连成一条水渠，指针下的闸门升起，水面跟着抬高。',
  rules: [1, 5, 8, 9],
  range: [12, 18, 24],
  tour: [[111, 149], [170, 179], [230, 209], [289, 238], null],
  mount: mount,
});
