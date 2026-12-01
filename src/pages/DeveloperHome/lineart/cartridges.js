const {
  Cam,
  facing,
  fit,
  flatDot,
  mk,
  open,
  place,
  pointer,
  poly,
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

const N = 3,
  TW = 26,
  TD = 16,
  GAP = 16,
  X0 = 0,
  Y0 = 8,
  TZ = 7,
  H0 = 30;

function mount(ref, value) {
  const stage = ref.stage,
    svg = ref.svg,
    read = ref.read;
  const bag = disposer();
  let lift = value;
  const x1 = X0 + N * TW + (N - 1) * GAP;
  const tray = [-14, -6, x1 + 14, Y0 + TD + 10];
  const C = Cam(45, 0.5, 2.4);
  fit(
    C,
    [
      [tray[0], tray[1], 0],
      [tray[2], tray[3], 0],
      [tray[2], tray[1], 0],
      [tray[0], tray[3], 0],
      [X0, Y0, TZ + H0 + 28],
      [x1, Y0 + TD, TZ + H0 + 28],
    ],
    200,
    176,
  );
  const P = proj(C),
    front = facing(C);
  const g = mk('g', {}, svg);
  const trayRing = rings(tray[0], tray[1], tray[2], tray[3], 8, 1.6);
  put(solid(g), prism(P, front, trayRing[0], trayRing[1], 0, TZ));

  const items = [];
  for (let i = 0; i < N; i++) {
    const x = X0 + i * (TW + GAP);
    const footprint = rings(x, Y0, x + TW, Y0 + TD, 3.2, 1.05);
    const el = solid(g);
    items.push({
      i: i,
      x: x,
      footprint: footprint,
      el: el,
      dots: [flatDot(el.g, C, 1.05, 'dot m'), flatDot(el.g, C, 1.05, 'dot m')],
      groove: mk('path', { class: 'nf lo' }, el.g),
      window: mk('path', { class: 'nf lo' }, el.g),
      h: tween(H0),
      drawn: NaN,
    });
  }

  function draw(it, h) {
    if (h === it.drawn) return;
    it.drawn = h;
    const z1 = TZ + h;
    put(it.el, prism(P, front, it.footprint[0], it.footprint[1], TZ, z1));
    const left = P(it.x + 8, Y0 + TD / 2, z1);
    const right = P(it.x + TW - 8, Y0 + TD / 2, z1);
    place(it.dots[0], left);
    place(it.dots[1], right);
    it.groove.setAttribute('d', open([left, right]));
    it.window.setAttribute(
      'd',
      poly([
        P(it.x + 4.5, Y0 + TD, z1 - 18),
        P(it.x + TW - 4.5, Y0 + TD, z1 - 18),
        P(it.x + TW - 4.5, Y0 + TD, z1 - 7),
        P(it.x + 4.5, Y0 + TD, z1 - 7),
      ]),
    );
  }

  const board = register(stage, function (_dt, now) {
    let moving = false;
    for (let i = 0; i < items.length; i++) {
      draw(items[i], tval(items[i].h, now));
      if (!tdone(items[i].h, now)) moving = true;
    }
    return moving;
  });
  bag.add(board.unregister);

  const heads = items.map(function (it) {
    return P(it.x + TW / 2, Y0 + TD / 2, TZ + H0);
  });
  function hit(p) {
    let best = -1,
      bestD = 32 * 32;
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
    const from = a < 0 ? act : a;
    act = a;
    for (let i = 0; i < items.length; i++) {
      const on = i === a;
      tset(items[i].h, on ? H0 + lift : H0, now, Math.abs(i - from) * 50);
      items[i].el.sil.classList.toggle('hi', on);
      items[i].dots[0].setAttribute('class', on ? 'dot' : 'dot m');
      items[i].dots[1].setAttribute('class', on ? 'dot' : 'dot m');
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
      lift = v;
      if (act < 0) return;
      tset(items[act].h, H0 + lift, performance.now(), 0);
      board.wake();
    },
    destroy: bag.dispose,
  };
}

hairline({
  name: 'cartridges',
  means: '三张卡带立在托盘里，指针下的那张再升高一截。',
  rules: [1, 5, 8, 9],
  range: [14, 21, 28],
  tour: [[125, 121], [197, 156], [268, 192], null],
  mount: mount,
});
