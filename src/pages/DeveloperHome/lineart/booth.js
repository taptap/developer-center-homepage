const {
  Cam,
  circ,
  facing,
  fit,
  hull,
  mk,
  open,
  pointer,
  poly,
  prism,
  proj,
  put,
  rrect,
  reducedMotion,
  register,
  solid,
  tdone,
  tset,
  tval,
  tween,
  unproj,
  disposer,
} = HL;

const JOX = -9.7,
  JOY = -3.24;
const BX = 46.2,
  BY = 29,
  BZ = 6.8;
const JX = 12 + JOX + 0.81,
  JY = 15.2 + JOY - 0.81,
  JR = 1.7,
  JLEN = 11,
  OUTER = 9.6,
  INNER = 5.8;
const A = 10.4,
  TX = 29 + JOX - 1.62,
  TY = 4.2 + JOY - 1.62;
const BALL = 26;
const QX = 16 - 9.7 - 16.16 + 6.46 - 8.08 + 3.23,
  QY = -24 - 16.16 - 16.16 + 6.46 - 8.08 + 3.23,
  QW = 38,
  QD = 38,
  QZ = 17.5;
const PR = 13.2,
  PH = 3.9;
const CS = 20,
  GREEN = 'rgba(0, 217, 197, 0.5)';

function shift(ring, x, y) {
  return ring.map(function (q) {
    return { u: q.u + x, v: q.v + y, nu: q.nu, nv: q.nv };
  });
}

function slab(x0, y0, x1, y1, r, b, n) {
  return [rrect(x0, y0, x1, y1, r, n), rrect(x0 + b, y0 + b, x1 - b, y1 - b, Math.max(0.35, r - b), n)];
}

function mount(ref) {
  const stage = ref.stage,
    svg = ref.svg,
    read = ref.read;
  const bag = disposer();
  const C = Cam(45, 0.5, 3.5);
  const zScale = C.S * Math.sqrt(0.75);
  const pcx = QX + QW / 2,
    pcy = QY + QD / 2;
  const puckTop = QZ + PH;
  const cubeRest = puckTop + 8;
  const ballTop = BZ + JLEN + (BALL * 2 - 4) / zScale;
  fit(
    C,
    [
      [JOX, JOY, 0],
      [JOX + BX, JOY, 0],
      [JOX, JOY + BY, 0],
      [JOX + BX, JOY + BY, 0],
      [JX, JY, ballTop],
      [QX, QY, 0],
      [QX + QW, QY, 0],
      [QX, QY + QD, 0],
      [QX + QW, QY + QD, QZ],
      [pcx, pcy, cubeRest + CS + 2],
      [JX + 18, JOY + BY + 4, 3],
      [QX + QW + 4, QY + QD * 0.7, 8],
    ],
    200,
    166,
  );
  const P = proj(C),
    front = facing(C);
  const g = mk('g', {}, svg);

  function trace(ring, z) {
    return poly(
      ring.map(function (q) {
        return P(q.u, q.v, z);
      }),
    );
  }
  function mark(ring, z, cls, parent) {
    return mk('path', { class: cls, d: trace(ring, z) }, parent || g);
  }
  function world(p) {
    return P(p[0], p[1], p[2]);
  }
  function quad(pts) {
    return poly(pts.map(world));
  }

  const tray = slab(QX, QY, QX + QW, QY + QD, 5.2, 1.15, 10);
  put(solid(g), prism(P, front, tray[0], tray[1], 0, QZ));
  const puck = shift(circ(PR, 28), pcx, pcy);
  const puckIn = shift(circ(PR - 0.7, 28), pcx, pcy);
  put(solid(g), prism(P, front, puck, puckIn, QZ, puckTop));
  mark(shift(circ(PR * 0.73, 28), pcx, pcy), puckTop, 'nf');
  mark(shift(circ(PR * 0.51, 24), pcx, pcy), puckTop, 'nf');
  [0.4, 2.5, 4.6].forEach(function (a) {
    const dot = mk('ellipse', { class: 'dot m', rx: 2.2, ry: 2.2 * C.k }, g);
    const at = P(pcx + Math.cos(a) * (PR * 0.84), pcy + Math.sin(a) * (PR * 0.84), puckTop);
    dot.setAttribute('cx', at[0]);
    dot.setAttribute('cy', at[1]);
  });

  const base = slab(JOX, JOY, JOX + BX, JOY + BY, 5.6, 1.15, 12);
  put(solid(g), prism(P, front, base[0], base[1], 0, BZ));
  mark(shift(circ(OUTER, 32), JX, JY), BZ, 'nf');
  mark(shift(circ(INNER, 28), JX, JY), BZ, 'nf');

  const stick = mk('g', {}, g);
  const shaft = solid(stick);
  put(shaft, prism(P, front, shift(circ(JR, 22), JX, JY), shift(circ(JR - 0.32, 20), JX, JY), BZ, BZ + JLEN));
  const ballAt = P(JX, JY, BZ + JLEN + (BALL - 4) / zScale);
  mk('ellipse', { class: 'sil', cx: ballAt[0], cy: ballAt[1], rx: BALL, ry: BALL }, stick);

  const cap = BZ + 3.2;
  const slot = mark(rrect(TX, TY, TX + A, TY + A * 2, 1.45, 8), BZ, 'nf sil');
  const knobG = mk('g', {}, g);
  const knob = solid(knobG);
  const grooves = [0, 1, 2].map(function () {
    return mk('path', { class: 'nf' }, knobG);
  });
  const yFront = TY + A;
  const slide = tween(0);
  const kx = 0,
    ky = 0;
  let knobDrawn = NaN;
  function drawKnob(y0) {
    const y = Math.round(y0 * 100) / 100;
    if (y === knobDrawn) return;
    knobDrawn = y;
    const foot = slab(TX + kx, y + ky, TX + kx + A, y + ky + A, 1.4, 0.55, 6);
    put(knob, prism(P, front, foot[0], foot[1], BZ, cap));
    [0.3, 0.5, 0.7].forEach(function (t, i) {
      const gy = y + A * t - 0.32;
      grooves[i].setAttribute(
        'd',
        trace(rrect(TX + kx + 1.6, gy + ky, TX + kx + A - 1.6, gy + ky + 0.64, 0.3, 4), cap),
      );
    });
  }
  drawKnob(yFront);

  const cubeG = mk('g', {}, g);
  const faces = [0, 1, 2].map(function () {
    return mk('path', { class: 'sil' }, cubeG);
  });
  const greens = [0, 1, 2].map(function () {
    return mk('path', { class: 'fo' }, cubeG);
  });
  const grids = [0, 1, 2, 3, 4, 5].map(function () {
    return mk('path', { class: 'nf' }, cubeG);
  });
  const cx0 = pcx - CS / 2,
    cy0 = pcy - CS / 2;
  let cubeDrawn = NaN;
  function drawCube(lift) {
    const z0 = Math.round((cubeRest + lift) * 50) / 50;
    if (z0 === cubeDrawn) return;
    cubeDrawn = z0;
    const x0 = cx0,
      x1 = cx0 + CS,
      y0 = cy0,
      y1 = cy0 + CS,
      z1 = z0 + CS;
    const mx = (x0 + x1) / 2,
      my = (y0 + y1) / 2,
      mz = (z0 + z1) / 2;
    faces[0].setAttribute(
      'd',
      quad([
        [x1, y0, z0],
        [x1, y1, z0],
        [x1, y1, z1],
        [x1, y0, z1],
      ]),
    );
    faces[1].setAttribute(
      'd',
      quad([
        [x0, y1, z0],
        [x1, y1, z0],
        [x1, y1, z1],
        [x0, y1, z1],
      ]),
    );
    faces[2].setAttribute(
      'd',
      quad([
        [x0, y0, z1],
        [x1, y0, z1],
        [x1, y1, z1],
        [x0, y1, z1],
      ]),
    );
    greens[0].setAttribute(
      'd',
      quad([
        [x1, my, mz],
        [x1, y1, mz],
        [x1, y1, z1],
        [x1, my, z1],
      ]),
    );
    greens[1].setAttribute(
      'd',
      quad([
        [mx, y1, z0],
        [x1, y1, z0],
        [x1, y1, mz],
        [mx, y1, mz],
      ]),
    );
    greens[2].setAttribute(
      'd',
      quad([
        [x0, my, z1],
        [mx, my, z1],
        [mx, y1, z1],
        [x0, y1, z1],
      ]),
    );
    grids[0].setAttribute('d', open([world([x1, my, z0]), world([x1, my, z1])]));
    grids[1].setAttribute('d', open([world([x1, y0, mz]), world([x1, y1, mz])]));
    grids[2].setAttribute('d', open([world([mx, y1, z0]), world([mx, y1, z1])]));
    grids[3].setAttribute('d', open([world([x0, y1, mz]), world([x1, y1, mz])]));
    grids[4].setAttribute('d', open([world([mx, y0, z1]), world([mx, y1, z1])]));
    grids[5].setAttribute('d', open([world([x0, my, z1]), world([x1, my, z1])]));
  }
  drawCube(0);

  function ringOnX(x, y, z, r) {
    const pts = [];
    const n = 16;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      pts.push(P(x, y + Math.cos(a) * r, z + Math.sin(a) * r));
    }
    return poly(pts);
  }
  function ringOnY(x, y, z, r) {
    const pts = [];
    const n = 16;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      pts.push(P(x + Math.cos(a) * r, y, z + Math.sin(a) * r));
    }
    return poly(pts);
  }
  function rectYZ(x, y0, y1, z0, z1, rad) {
    const pts = [];
    const n = 5;
    const corners = [
      [y1 - rad, z1 - rad, 0],
      [y0 + rad, z1 - rad, Math.PI / 2],
      [y0 + rad, z0 + rad, Math.PI],
      [y1 - rad, z0 + rad, Math.PI * 1.5],
    ];
    for (let c = 0; c < 4; c++) {
      const cy = corners[c][0],
        cz = corners[c][1],
        a0 = corners[c][2];
      for (let k = 0; k <= n; k++) {
        const a = a0 + (Math.PI / 2) * (k / n);
        pts.push([x, cy + Math.cos(a) * rad, cz + Math.sin(a) * rad]);
      }
    }
    return pts;
  }
  const sideX = JOX + BX;
  const sideY = JOY + BY * 0.46;
  const sideZ = BZ * 0.53;
  mk('path', { class: 'nf sil', d: ringOnX(sideX, sideY, sideZ, 1.35) }, g);
  const faceX = QX + QW;
  const portY = QY + QD * 0.482;
  const portZ = QZ * 0.565;
  const usbW = 8.4,
    usbH = 3.1,
    usbR = 1.9,
    usbD = 2.4;
  const usbBack = rectYZ(faceX - 0.15, portY - usbW, portY + usbW, portZ - usbH, portZ + usbH, usbR);
  const usbFace = rectYZ(faceX + usbD, portY - usbW, portY + usbW, portZ - usbH, portZ + usbH, usbR);
  function flat(ring) {
    return ring.map(function (q) {
      return P(q[0], q[1], q[2]);
    });
  }
  function rectXZ(y, x0, x1, z0, z1, rad) {
    const pts = [];
    const n = 4;
    const corners = [
      [x1 - rad, z1 - rad, 0],
      [x0 + rad, z1 - rad, Math.PI / 2],
      [x0 + rad, z0 + rad, Math.PI],
      [x1 - rad, z0 + rad, Math.PI * 1.5],
    ];
    for (let c = 0; c < 4; c++) {
      const cx = corners[c][0],
        cz = corners[c][1],
        a0 = corners[c][2];
      for (let k = 0; k <= n; k++) {
        const a = a0 + (Math.PI / 2) * (k / n);
        pts.push([cx + Math.cos(a) * rad, y, cz + Math.sin(a) * rad]);
      }
    }
    return pts;
  }
  const usbCap = flat(usbFace);
  mk('path', { class: 'sil', d: poly(hull(usbCap.concat(flat(usbBack)))) }, g);
  mk('path', { class: 'sil', d: poly(usbCap) }, g);
  const plugX = faceX + usbD;
  mk('path', { class: 'nf sil', d: ringOnX(plugX, portY, portZ, 1.35) }, g);
  const padY = QY + QD;
  const padS = 4.05,
    padG = 1.45,
    padD = 0.55,
    padR = 0.72;
  const padZ = QZ * 0.46;
  const padX = QX + 6.6;
  for (let i = 0; i < 3; i++) {
    const x0 = padX + i * (padS + padG);
    const back = rectXZ(padY - 0.04, x0, x0 + padS, padZ - padS / 2, padZ + padS / 2, padR);
    const cap = rectXZ(padY + padD, x0, x0 + padS, padZ - padS / 2, padZ + padS / 2, padR);
    const capP = flat(cap);
    mk('path', { class: 'nf', d: poly(hull(capP.concat(flat(back)))) }, g);
    mk('path', { class: 'nf', d: poly(capP) }, g);
  }
  const joyEnd = P(sideX, sideY, sideZ);
  const wireRight = P(JOX + BX * 0.9, JOY + BY, BZ * 0.42);
  HL.mk(
    'circle',
    { 'data-wire-anchor': 'right', cx: wireRight[0], cy: wireRight[1], r: '1.5', fill: 'none', stroke: 'none' },
    g,
  );
  mk('path', { class: 'nf sil', d: ringOnY(JOX + BX * 0.9, JOY + BY, BZ * 0.42, 1.35) }, g);
  const cubeEnd = P(plugX, portY, portZ);
  const src = [
    [221.5, 32],
    [314.777, 78.6385],
    [335.743, 89.1215],
    [336.254, 118.858],
    [315.66, 130.055],
    [157.316, 216.147],
    [121.243, 235.76],
    [77.8014, 236.245],
    [41.3004, 217.442],
    [22, 207.5],
  ];
  const va = src[0],
    vb = src[9];
  const vx = vb[0] - va[0],
    vy = vb[1] - va[1];
  const wx = joyEnd[0] - cubeEnd[0],
    wy = joyEnd[1] - cubeEnd[1];
  const lv = Math.sqrt(vx * vx + vy * vy),
    lw = Math.sqrt(wx * wx + wy * wy);
  const sc = lw / lv;
  const cos = (vx * wx + vy * wy) / (lv * lw);
  const sin = (vx * wy - vy * wx) / (lv * lw);
  const mapped = src.map(function (pt) {
    const dx = (pt[0] - va[0]) * sc,
      dy = (pt[1] - va[1]) * sc;
    return [cubeEnd[0] + dx * cos - dy * sin, cubeEnd[1] + dx * sin + dy * cos];
  });
  function num(v) {
    return Math.round(v * 100) / 100;
  }
  function xy(pt) {
    return num(pt[0]) + ' ' + num(pt[1]);
  }
  const cable = mk(
    'path',
    {
      d:
        'M' +
        xy(mapped[0]) +
        'L' +
        xy(mapped[1]) +
        'C' +
        xy(mapped[2]) +
        ' ' +
        xy(mapped[3]) +
        ' ' +
        xy(mapped[4]) +
        'L' +
        xy(mapped[5]) +
        'C' +
        xy(mapped[6]) +
        ' ' +
        xy(mapped[7]) +
        ' ' +
        xy(mapped[8]) +
        'L' +
        xy(mapped[9]),
    },
    g,
  );
  cable.style.fill = 'none';
  cable.style.stroke = '#A4A4AC';
  cable.style.strokeWidth = '2.25';
  cable.style.strokeLinecap = 'round';

  const board = register(stage, function (_dt, now) {
    drawKnob(yFront + (TY - yFront) * tval(slide, now));
    if (reducedMotion()) {
      drawCube(0);
      return !tdone(slide, now);
    }
    drawCube(Math.sin(now / 560) * 1.15);
    return true;
  });
  bag.add(board.unregister);

  let overKnob = false,
    overCube = false,
    lit = false;
  function paint() {
    greens.forEach(function (el) {
      el.style.fill = lit ? GREEN : '';
    });
    faces.forEach(function (el) {
      el.classList.toggle('hi', lit);
    });
    knob.sil.classList.toggle('hi', lit);
    cable.style.stroke = lit ? '#00D9C5' : '#A4A4AC';
    read.textContent = lit ? (overCube ? '魔方' : '开关') : 'rest';
  }
  function setLit(on) {
    if (on === lit) {
      paint();
      return;
    }
    lit = on;
    tset(slide, on ? 1 : 0, performance.now(), 0);
    paint();
    board.wake();
  }
  function chooseKnob(on) {
    if (on === overKnob) return;
    overKnob = on;
    setLit(overKnob || overCube);
  }
  function chooseCube(on) {
    if (on === overCube) return;
    overCube = on;
    setLit(overKnob || overCube);
  }
  const cubeHit = P(pcx, pcy, cubeRest + CS / 2);
  function hitCube(p) {
    const dx = p[0] - cubeHit[0],
      dy = p[1] - cubeHit[1];
    return dx * dx + dy * dy < 64 * 64;
  }
  function hitKnob(p) {
    const w = unproj(C, p[0], p[1], cap);
    return w[0] >= TX - 1.4 && w[0] <= TX + A + 1.4 && w[1] >= TY - 1.4 && w[1] <= TY + A * 2 + 1.4;
  }
  bag.add(
    pointer(stage, {
      move: function (p) {
        chooseCube(hitCube(p));
        chooseKnob(hitKnob(p));
      },
      leave: function () {
        chooseCube(false);
        chooseKnob(false);
      },
    }),
  );
  bag.add(function () {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
  });
  read.textContent = 'rest';
  return { set: function () {}, destroy: bag.dispose };
}

hairline({
  name: 'booth',
  means: '手柄台连着右后方的魔方台。魔方轻轻悬着，指针靠近时两块转成绿色。',
  rules: [1, 4, 7, 9],
  range: [0, 1, 1],
  tour: [[131, 128], [175, 207], [238, 99], null],
  mount: mount,
});
