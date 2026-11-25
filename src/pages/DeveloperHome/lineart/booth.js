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
  disposer,
} = HL;

const JOX = -9.7 + 9.2,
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
const QX = 16 - 9.7 - 16.16 + 6.46 - 8.08 + 3.23 - 5 - 5.8 + 3.4,
  QY = -24 - 16.16 - 16.16 + 6.46 - 8.08 + 3.23 - 8 + 6.67,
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

  const padY = QY + QD;
  const padS = 4.05,
    padG = 1.45,
    padD = 0.55,
    padR = 0.72;
  const padZ = QZ * 0.3;
  const padX = QX + 11.4;
  for (let i = 0; i < 3; i++) {
    const x0 = padX + i * (padS + padG);
    const back = rectXZ(padY - 0.04, x0, x0 + padS, padZ - padS / 2, padZ + padS / 2, padR);
    const cap = rectXZ(padY + padD, x0, x0 + padS, padZ - padS / 2, padZ + padS / 2, padR);
    const capP = flat(cap);
    mk('path', { class: 'nf', d: poly(hull(capP.concat(flat(back)))) }, g);
    mk('path', { class: 'nf', d: poly(capP) }, g);
  }

  const faceX = QX + QW;
  const portY = QY + QD * 0.482;
  const portZ = QZ * 0.565;
  const usbD = 2.4;
  const plugX = faceX + usbD;
  const usbW = 8.4;
  const usbH = 3.1;
  const usbR = 1.9;
  const usbBack = rectYZ(faceX - 0.15, portY - usbW, portY + usbW, portZ - usbH, portZ + usbH, usbR);
  const usbFace = rectYZ(faceX + usbD, portY - usbW, portY + usbW, portZ - usbH, portZ + usbH, usbR);
  const usbCap = flat(usbFace);
  mk('path', { class: 'sil', d: poly(hull(usbCap.concat(flat(usbBack)))) }, g);
  mk('path', { class: 'sil', d: poly(usbCap) }, g);
  mk('path', { class: 'nf sil', d: ringOnX(plugX, portY, portZ, 1.35) }, g);

  const joyEnd = P(JOX + BX * 0.96, JOY + BY * 0.12, BZ);
  const wireRight = P(JOX + BX * 0.48, JOY + BY, BZ * 0.5);
  HL.mk(
    'circle',
    { 'data-wire-anchor': 'right', cx: wireRight[0], cy: wireRight[1], r: '1.5', fill: 'none', stroke: 'none' },
    g,
  );
  const cubeEnd = P(plugX, portY, portZ);
  const figmaCable = [
    [63, 1],
    [63, 1],
    [70.6209, 5.60096],
    [84.5605, 14.3581],
    [98.5, 23.1153],
    [91, 31.587],
    [77.9553, 39.1183],
    [1, 82.5],
  ];
  const figmaStart = figmaCable[0];
  const figmaEnd = figmaCable[7];
  const figmaVx = figmaEnd[0] - figmaStart[0];
  const figmaVy = figmaEnd[1] - figmaStart[1];
  const cableVector = [joyEnd[0] - cubeEnd[0], joyEnd[1] - cubeEnd[1]];
  const figmaLength = Math.sqrt(figmaVx * figmaVx + figmaVy * figmaVy);
  const cableLength = Math.sqrt(cableVector[0] * cableVector[0] + cableVector[1] * cableVector[1]);
  const cableScale = cableLength / figmaLength;
  const cableAngle = Math.atan2(cableVector[1], cableVector[0]) - Math.atan2(figmaVy, figmaVx);
  const cableCos = Math.cos(cableAngle);
  const cableSin = Math.sin(cableAngle);
  function cablePoint(x, y) {
    const dx = (x - figmaStart[0]) * cableScale;
    const dy = (y - figmaStart[1]) * cableScale;
    return [
      Math.round((cubeEnd[0] + dx * cableCos - dy * cableSin) * 100) / 100,
      Math.round((cubeEnd[1] + dx * cableSin + dy * cableCos) * 100) / 100,
    ];
  }
  const shortStretch = 1.325;
  const mapped = figmaCable.map(function (pt, index) {
    if (index === 0 || index === figmaCable.length - 1) {
      return cablePoint(pt[0], pt[1]);
    }
    return cablePoint(
      figmaStart[0] + (pt[0] - figmaStart[0]) * shortStretch,
      figmaStart[1] + (pt[1] - figmaStart[1]) * shortStretch,
    );
  });
  const junction = mapped[6];
  const lineEnd = mapped[7];
  const lineX = lineEnd[0] - junction[0];
  const lineY = lineEnd[1] - junction[1];
  const lineLen = Math.sqrt(lineX * lineX + lineY * lineY);
  const handleX = junction[0] - mapped[5][0];
  const handleY = junction[1] - mapped[5][1];
  const handleLen = Math.sqrt(handleX * handleX + handleY * handleY) * 1.6;
  mapped[5] = [
    Math.round((junction[0] - (lineX / lineLen) * handleLen) * 100) / 100,
    Math.round((junction[1] - (lineY / lineLen) * handleLen) * 100) / 100,
  ];
  function cablePair(point) {
    return point[0] + ' ' + point[1];
  }
  const cable = mk(
    'path',
    {
      d:
        'M ' +
        cablePair(mapped[0]) +
        ' C ' +
        cablePair(mapped[1]) +
        ' ' +
        cablePair(mapped[2]) +
        ' ' +
        cablePair(mapped[3]) +
        ' C ' +
        cablePair(mapped[4]) +
        ' ' +
        cablePair(mapped[5]) +
        ' ' +
        cablePair(mapped[6]) +
        ' L ' +
        cablePair(mapped[7]),
    },
    g,
  );
  cable.style.fill = 'none';
  cable.style.stroke = '#A4A4AC';
  cable.style.strokeWidth = '1.5';
  cable.style.strokeLinecap = 'round';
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

  let hovering = false;
  let floatEpoch = 0;
  let floatOn = true;
  let resumeValue = null;
  const cubeDrop = tween(0);
  function sineLift(now) {
    return Math.sin((now - floatEpoch) / 560) * 1.15;
  }
  function cubeLift(now) {
    if (reducedMotion()) return hovering ? -1.15 : 0;
    if (!floatOn) return tval(cubeDrop, now);
    return sineLift(now);
  }
  const board = register(stage, function (_dt, now) {
    drawKnob(yFront + (TY - yFront) * tval(slide, now));
    if (reducedMotion()) {
      drawCube(hovering ? -1.15 : 0);
      return !tdone(slide, now);
    }
    if (resumeValue !== null && !hovering) {
      const held = resumeValue;
      resumeValue = null;
      const unit = Math.max(-1, Math.min(1, held / 1.15));
      floatEpoch = now - Math.asin(unit) * 560;
      floatOn = true;
    }
    if (floatOn) {
      drawCube(sineLift(now));
      return true;
    }
    drawCube(tval(cubeDrop, now));
    return !tdone(cubeDrop, now) || !tdone(slide, now);
  });
  bag.add(board.unregister);

  let lit = false;
  function paint() {
    greens.forEach(function (el) {
      el.style.fill = lit ? GREEN : '';
    });
    faces.forEach(function (el) {
      el.classList.toggle('hi', lit);
    });
    knob.sil.classList.toggle('hi', lit);
    cable.style.stroke = lit ? '#00D9C5' : '#A4A4AC';
    read.textContent = lit ? '亮' : 'rest';
  }
  function setHover(on) {
    if (on === hovering) return;
    const now = performance.now();
    if (on) {
      const from = cubeLift(now);
      hovering = true;
      floatOn = false;
      resumeValue = null;
      cubeDrop.from = from;
      cubeDrop.to = -1.15;
      cubeDrop.t0 = now;
    } else if (reducedMotion()) {
      hovering = false;
      floatOn = true;
      resumeValue = null;
    } else {
      resumeValue = cubeLift(now);
      hovering = false;
    }
    lit = on;
    tset(slide, on ? 1 : 0, now, 0);
    paint();
    board.wake();
  }
  bag.add(
    pointer(stage, {
      move: function (_p, e) {
        if (e && e.pointerType === 'ghost') return;
        setHover(true);
      },
      leave: function (e) {
        if (e && e.pointerType === 'ghost') return;
        setHover(false);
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
