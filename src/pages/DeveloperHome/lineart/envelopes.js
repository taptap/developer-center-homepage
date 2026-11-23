const {
  Cam,
  facing,
  fit,
  flatDot,
  mk,
  open,
  place,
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
  disposer,
} = HL;

const N = 4,
  W = 56,
  D = 34,
  TH = 4,
  LZ = 14;

function mount(ref, value) {
  const stage = ref.stage,
    svg = ref.svg,
    read = ref.read;
  const bag = disposer();
  let slide = value;
  const corners = [];
  for (let i = 0; i < N; i++) {
    const x = i * 8,
      y = i * 16;
    corners.push([x, y, 0], [x + W, y + D, TH], [x, y + 22, LZ + TH], [x + W, y + D + 22, LZ + TH]);
  }
  const C = Cam(45, 0.5, 2.8);
  fit(C, corners, 200, 170);
  const P = proj(C),
    front = facing(C);
  const g = mk('g', {}, svg);
  const items = [];
  for (let i = 0; i < N; i++) {
    const el = solid(g);
    items.push({
      i: i,
      x: i * 8,
      y: i * 16,
      el: el,
      flap: mk('path', { class: 'nf lo' }, el.g),
      seal: flatDot(el.g, C, 1.35, 'dot m'),
      dy: tween(0),
      dz: tween(0),
      drawn: '',
    });
  }

  function draw(it, dy, dz) {
    const key = dy + '/' + dz;
    if (key === it.drawn) return;
    it.drawn = key;
    const x = it.x,
      y = it.y + dy,
      z1 = dz + TH;
    const footprint = rings(x, y, x + W, y + D, 3.4, 1);
    put(it.el, prism(P, front, footprint[0], footprint[1], dz, z1));
    it.flap.setAttribute('d', open([P(x + 9, y + 9, z1), P(x + W / 2, y + D - 7, z1), P(x + W - 9, y + 9, z1)]));
    place(it.seal, P(x + W / 2, y + D * 0.62, z1));
  }

  function order(now) {
    const list = items.slice().sort(function (a, b) {
      return a.x + a.y + tval(a.dy, now) - (b.x + b.y + tval(b.dy, now));
    });
    for (let i = 0; i < list.length; i++) g.appendChild(list[i].el.g);
  }

  const board = register(stage, function (_dt, now) {
    let moving = false;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      draw(it, tval(it.dy, now), tval(it.dz, now));
      if (!tdone(it.dy, now) || !tdone(it.dz, now)) moving = true;
    }
    order(now);
    return moving;
  });
  bag.add(board.unregister);

  const heads = items.map(function (it) {
    return P(it.x + W / 2, it.y + D / 2, TH);
  });
  function hit(p) {
    let best = -1,
      bestD = 28 * 28;
    for (let i = 0; i < heads.length; i++) {
      const dx = p[0] - heads[i][0],
        dy = p[1] - heads[i][1],
        d2 = dx * dx + dy * dy;
      if (d2 < bestD) {
        bestD = d2;
        best = i;
      }
    }
    return best;
  }

  let act = -1;
  function choose(a) {
    if (a === act) return;
    const now = performance.now();
    act = a;
    for (let i = 0; i < items.length; i++) {
      const on = i === a;
      tset(items[i].dy, on ? slide : 0, now, 0);
      tset(items[i].dz, on ? LZ : 0, now, 0);
      items[i].el.sil.classList.toggle('hi', on);
      items[i].seal.setAttribute('class', on ? 'dot' : 'dot m');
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
      slide = v;
      if (act < 0) return;
      tset(items[act].dy, slide, performance.now(), 0);
      board.wake();
    },
    destroy: bag.dispose,
  };
}

hairline({
  name: 'envelopes',
  means: '四封信叠在桌上，指针下的那封向前滑出来。',
  rules: [1, 6, 8, 10],
  range: [12, 17, 22],
  tour: [[246, 140], [230, 164], [214, 188], [198, 212], null],
  mount: mount,
});
