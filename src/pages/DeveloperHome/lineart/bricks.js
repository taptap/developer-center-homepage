const {
  Cam,
  circ,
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
  reducedMotion,
  disposer,
} = HL;

const P = 16,
  H = 12,
  STUD = 3.8,
  SR = 4.3,
  FX = 68,
  FY = 30,
  LMAX = 18;
const OUTER = circ(SR, 14);
const INNER = circ(SR - 0.9, 14);

function shift(ring, x, y) {
  return ring.map(function (q) {
    return { u: q.u + x, v: q.v + y, nu: q.nu, nv: q.nv };
  });
}

function cells(x, y, nx, ny) {
  const out = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) out.push([x + (i + 0.5) * P, y + (j + 0.5) * P]);
  return out;
}

function mount(ref, value) {
  const stage = ref.stage,
    svg = ref.svg,
    read = ref.read;
  const bag = disposer();
  let lift = value;
  let tapLift = Math.max(0, lift - 4);
  const top = H + LMAX + STUD;
  const C = Cam(45, 0.5, 3.15);
  fit(
    C,
    [
      [0, 0, 0],
      [64, 0, 0],
      [0, 32, 0],
      [64, 32, 0],
      [0, 0, top],
      [64, 32, top],
      [FX, FY, 0],
      [FX + 32, FY, 0],
      [FX, FY + 32, 0],
      [FX + 32, FY + 32, 0],
      [FX, FY, top],
      [FX + 32, FY + 32, top],
    ],
    200,
    166,
  );
  const project = proj(C),
    front = facing(C);
  const g = HL.mk('g', {}, svg);
  const wireX = FX + 2 * P,
    wireY = FY + 25,
    wireZ = 8.64;
  const wireLeft = project(wireX, wireY, wireZ);
  HL.mk(
    'circle',
    { 'data-wire-anchor': 'left', cx: wireLeft[0], cy: wireLeft[1], r: '1.5', fill: 'none', stroke: 'none' },
    g,
  );

  function brick(x, y, nx, ny, studs) {
    const foot = rings(x, y, x + nx * P, y + ny * P, 1.5, 0.8);
    const body = solid(g);
    const spots = studs === false ? [] : cells(x, y, nx, ny);
    const tops = spots.map(function (at) {
      return {
        el: solid(g),
        ring: shift(OUTER, at[0], at[1]),
        inner: shift(INNER, at[0], at[1]),
      };
    });
    return { foot: foot, body: body, tops: tops, drawn: NaN };
  }

  const base = brick(0, 0, 4, 2);
  const rider = brick(32, 0, 2, 2, false);
  function key(x0, y0, x1, y1) {
    const foot = rings(x0, y0, x1, y1, 1.15, 0.45);
    return { el: solid(g), foot: foot };
  }
  const keys = [key(54, 4.5, 58.6, 16.5), key(54, 17.7, 58.6, 22.3), key(54, 23.5, 58.6, 28.1)];
  keys[2].el.sil.classList.add('lit-plate');
  keys[2].el.sil.classList.add('lit-edge');
  keys[2].el.cr.classList.add('lit-line');
  let btnDrawn = NaN;
  function drawBtns(z0) {
    const z = Math.round(z0 * 20) / 20;
    if (z === btnDrawn) return;
    btnDrawn = z;
    for (let i = 0; i < keys.length; i++) {
      put(keys[i].el, prism(project, front, keys[i].foot[0], keys[i].foot[1], z, z + STUD / 2));
    }
  }
  const loose = brick(FX, FY, 2, 2);
  const looseTop = HL.mk('path', { class: 'fo lit-top' }, g);
  loose.tops[0].el.g.parentNode.insertBefore(looseTop, loose.tops[0].el.g);
  loose.topFace = looseTop;
  for (var si = 0; si < loose.tops.length; si++) {
    loose.tops[si].el.sil.classList.add('lit-stud');
    loose.tops[si].el.cr.classList.add('lit-stud');
  }
  const capFoot = rings(FX, FY, FX + 2 * P, FY + 2 * P, 1.5, 0.8);
  const cap = solid(g);
  const tapMark = HL.mk('g', {}, g);
  const tapParts = [];
  function tapShape(d) {
    const el = HL.mk('path', { d: d }, tapMark);
    el.classList.add('tap-mark');
    el.style.fill = '#9D9DA5';
    el.style.fillOpacity = '0.3';
    el.style.stroke = 'none';
    tapParts.push(el);
  }
  tapShape(
    'M107.301 2.94263C111.706 0.821589 117.956 -0.256263 124.033 0.0518545C135.462 0.6311 142.345 5.4194 144.032 6.80207C148.355 10.3477 149.36 13.9051 147.577 17.1277C145.497 20.8893 139.168 24.1621 134.34 25.2136L142.637 29.4654C145.532 30.9488 145.727 33.2257 143.083 34.7339L136.783 38.333C135.564 39.0335 133.347 39.0437 132.009 38.3583L93.8919 18.8272C91.3442 17.5217 89.5539 16.9272 88.0804 16.9038C87.8875 16.9028 87.7061 16.9074 87.5246 16.9238C86.9796 16.9729 86.4574 16.757 86.527 16.4874C86.869 15.1762 88.6718 13.3522 91.6701 11.9623C94.6687 10.5724 97.6537 9.86077 100.886 9.95017C100.938 8.21961 102.66 5.18443 107.306 2.94555L107.301 2.94263ZM113.982 9.99484C113.332 10.2958 112.734 10.6974 112.402 11.2128C111.792 12.1621 111.734 13.6305 114.924 15.2652L125.046 20.4515C125.584 20.7274 126.497 20.757 127.081 20.5146C129.027 19.7028 130.005 17.8417 129.504 15.9776L129.498 15.9746C128.647 12.8488 124.504 10.8757 122.758 10.1708C120.483 9.25302 118.394 8.98341 116.176 9.32759C115.636 9.41393 114.773 9.6282 113.982 9.99484Z',
  );
  tapShape(
    'M5.02909e-05 43.6728C-0.0061284 43.3989 0.558129 43.2162 1.08228 43.3234C2.67251 43.6543 4.37139 43.5566 5.42773 43.3777C7.2409 43.0683 8.90038 42.2539 11.0045 41.126C12.1819 40.4958 13.3603 39.8371 13.3701 39.8317L35.8311 27.0237C37.0497 26.329 39.2672 26.3187 40.5989 27.0011L46.7076 30.1312L46.7135 30.1285C49.3189 31.4636 49.4946 33.5123 47.1109 34.8716L40.6574 38.5529C40.3971 38.7018 40.4095 38.9275 40.699 39.0759L69.7441 53.9585C72.6388 55.4419 72.8337 57.7189 70.1898 59.227L63.1919 63.2229C61.9731 63.9234 59.7557 63.9336 58.4182 63.2482L26.8786 47.0875C26.5486 46.9184 25.9982 46.9186 25.6965 47.0923C25.0222 47.4783 23.8451 48.154 22.7272 48.7909C18.0184 51.4765 14.1788 51.8775 11.1414 51.6749C6.95938 51.3983 4.09113 49.7614 2.41218 48.2963C0.871155 46.9536 0.0475292 45.12 5.02909e-05 43.6728Z',
  );
  tapShape(
    'M67.128 24.0674C70.2565 22.6172 73.5421 21.5238 76.4532 20.7169C81.0107 19.4576 84.3681 19.4324 86.719 20.6369L107.999 31.5407C110.553 32.8491 112.349 33.4409 113.822 33.4643L113.816 33.4614C114.009 33.4623 114.191 33.4568 114.372 33.4405C114.917 33.3913 115.439 33.6072 115.37 33.8768C115.034 35.1852 113.232 37.0097 110.228 38.4024C107.223 39.7951 104.242 40.5039 101.004 40.4172C100.952 42.1478 99.2319 45.1834 94.5847 47.4223C90.1795 49.5434 83.9286 50.6208 77.8517 50.3126C66.4286 49.7362 60.2735 45.1131 58.6577 43.709C54.8052 40.3581 53.919 36.3155 56.2203 32.6211C58.5276 28.9183 62.6714 26.1332 67.128 24.0674ZM74.8284 29.8616C72.8823 30.6733 71.8977 32.5311 72.4047 34.3981C73.2554 37.5244 77.3992 39.4976 79.1458 40.2024C81.4204 41.1202 83.5086 41.3894 85.7263 41.0452C86.266 40.9588 87.1301 40.7453 87.9209 40.3789C88.5702 40.0779 89.1689 39.6755 89.5007 39.16C90.1101 38.2107 90.1682 36.7431 86.9783 35.1085L76.8625 29.9252C76.3241 29.6493 75.4122 29.6194 74.8284 29.8616Z',
  );
  const tapScale = 0.512;
  let capDrawn = NaN;
  function drawCap(z0) {
    const z = Math.round(z0 * 20) / 20;
    if (z === capDrawn) return;
    capDrawn = z;
    const topZ = z + H / 2;
    put(cap, prism(project, front, capFoot[0], capFoot[1], z, topZ));
    const mid = project(FX + P, FY + P, topZ);
    const tx = Math.round((mid[0] - 74.5 * tapScale - 3) * 10) / 10;
    const ty = Math.round((mid[1] - 32 * tapScale - 3) * 10) / 10;
    tapMark.setAttribute('transform', 'translate(' + tx + ' ' + ty + ') scale(' + tapScale + ')');
  }
  const parts = [base, rider, loose];
  const rise = [tween(0), tween(lift), tween(0)];

  function draw(part, z0) {
    if (z0 === part.drawn) return;
    part.drawn = z0;
    put(part.body, prism(project, front, part.foot[0], part.foot[1], z0, z0 + H));
    if (part.topFace) {
      part.topFace.setAttribute(
        'd',
        HL.poly(
          part.foot[0].map(function (q) {
            return project(q.u, q.v, z0 + H);
          }),
        ),
      );
    }
    for (let i = 0; i < part.tops.length; i++) {
      const stud = part.tops[i];
      put(stud.el, prism(project, front, stud.ring, stud.inner, z0 + H, z0 + H + STUD));
    }
  }

  const fig = HL.mk('g', {}, g);
  const figBody = HL.mk(
    'path',
    {
      class: 'sil',
      d: 'M108.761 295.768L54.6928 270.998C42.0489 265.205 33.9419 252.574 33.9419 238.666V117.936C33.9419 99.6781 45.1059 83.2767 62.0917 76.5803L154.3 40.2289C166.299 35.4988 179.357 34.1201 192.079 36.2404L271.556 49.4865C285.274 51.7728 295.329 63.642 295.329 77.5496V201.385C295.329 211.518 289.587 220.775 280.51 225.278L139.378 295.294C129.766 300.063 118.516 300.237 108.761 295.768Z',
    },
    fig,
  );
  const figTop = HL.mk(
    'path',
    {
      class: 'sil',
      d: 'M133.17 36.1595C118.809 43.2463 108 70 117 75.4999C122.516 78.8705 131.996 82.8432 138.509 85.414C143.033 87.1997 148.053 87.1241 152.582 85.3504L218.175 59.6629C220.023 58.9392 220.671 56.6576 219.437 55.1037C211.261 44.8108 196.205 28.2771 186.101 25.6222C172.094 21.9416 151.121 27.301 133.17 36.1595Z',
    },
    fig,
  );
  HL.mk(
    'path',
    { class: 'nf lo', d: 'M113.069 282.829V138.585C113.069 126.404 120.596 115.489 131.983 111.161L274.436 57.0049' },
    fig,
  );
  HL.mk(
    'path',
    {
      class: 'nf sil lit-plate lit-screen',
      d: 'M279.326 88.6058V191.274C279.326 198.858 274.942 205.759 268.076 208.981L147.075 265.77C141.179 268.537 134.407 264.234 134.407 257.721V147.645C134.407 139.695 139.218 132.537 146.578 129.534L267.077 80.3738C272.925 77.988 279.326 82.2899 279.326 88.6058Z',
    },
    fig,
  );
  const eyeA = HL.mk(
    'path',
    {
      class: 'nf sil eye',
      d: 'M175.185 215.646L180.869 213.179C186.717 210.642 190.5 204.876 190.5 198.502V159.193C190.5 153.434 184.598 149.561 179.315 151.854L173.631 154.321C167.783 156.858 164 162.624 164 168.998V208.307C164 214.066 169.902 217.939 175.185 215.646Z',
    },
    fig,
  );
  const eyeB = HL.mk(
    'path',
    {
      class: 'nf sil eye',
      d: 'M242.185 184.646L247.869 182.179C253.717 179.642 257.5 173.876 257.5 167.502V128.193C257.5 122.434 251.598 118.561 246.315 120.854L240.631 123.321C234.783 125.858 231 131.624 231 137.998V177.307C231 183.066 236.902 186.939 242.185 184.646Z',
    },
    fig,
  );
  HL.mk(
    'path',
    {
      class: 'sil',
      d: 'M99.8842 196.934C98.051 227.184 77.5476 235.194 63.221 235.892C48.8944 236.59 31.4589 226.847 26.8434 200.694C22.228 174.541 36.8622 149.927 63.221 149.927C81.4447 149.927 101.717 166.684 99.8842 196.934Z',
    },
    fig,
  );
  HL.mk(
    'path',
    {
      class: 'sil',
      d: 'M81.2054 190.791C84.2768 209.029 75.0688 225.784 60.6388 228.214C46.2089 230.644 32.0212 217.829 28.9499 199.591C25.8785 181.354 35.0865 164.599 49.5165 162.169C63.9464 159.739 78.1341 172.553 81.2054 190.791Z',
    },
    fig,
  );
  HL.mk(
    'path',
    {
      class: 'nf lo',
      d: 'M71.7342 192.385C73.6922 204.012 67.822 214.693 58.6228 216.243C49.4236 217.792 40.3788 209.622 38.4208 197.996C36.4628 186.369 42.3329 175.687 51.5322 174.138C60.7314 172.589 69.7762 180.759 71.7342 192.385Z',
    },
    fig,
  );
  HL.mk('path', { class: 'nf lo', d: 'M144 79C141.166 69.1667 136.6 48.4 141 44C146.5 38.5 172 29.5 183 29.5' }, fig);
  const figScale = 0.36,
    figAx = 124,
    figAy = 298;
  let figDrawn = NaN;
  function drawMonitor(z0) {
    const z = Math.round(z0 * 20) / 20;
    if (z === figDrawn) return;
    figDrawn = z;
    const p = project(48, 12, z);
    const tx = Math.round((p[0] - figAx * figScale - 34) * 10) / 10;
    const ty = Math.round((p[1] - figAy * figScale + 14) * 10) / 10;
    fig.setAttribute('transform', 'translate(' + tx + ' ' + ty + ') scale(' + figScale * 1.1 + ')');
  }

  function ringOnX(x, y, z, r) {
    const pts = [];
    const n = 16;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      pts.push(project(x, y + Math.cos(a) * r, z + Math.sin(a) * r));
    }
    return HL.poly(pts);
  }
  HL.mk('path', { class: 'nf sil wire-ring', d: ringOnX(wireX, wireY, wireZ, 1.5) }, g);

  let hovering = false;
  let settling = false;
  const robotDown = tween(lift);
  const tapDown = tween(tapLift);
  let floatEpoch = 0;
  function floatAt(now, base, phase, tw) {
    if (hovering || settling) return tval(tw, now);
    if (reducedMotion()) return base;
    return base + Math.sin((now - floatEpoch) / 560 + phase) * 1.15;
  }

  function isNight() {
    return !!(stage.closest && stage.closest('.hero--night'));
  }
  var PLATE = [17, 34, 55, 1];
  var EDGE = [68, 91, 102, 1];
  var LO = [68, 91, 102, 0.4];
  var G = [0, 217, 197, 1];
  var G30 = [0, 217, 197, 0.3];
  var G20 = [0, 217, 197, 0.2];
  var G50 = [0, 217, 197, 0.5];
  var CLEAR = [0, 217, 197, 0];
  var EDGE0 = [68, 91, 102, 0];
  function mixColor(a, b, t) {
    if (t < 0) t = 0;
    if (t > 1) t = 1;
    var ao = a[3] * (1 - t);
    var bo = b[3] * t;
    var o = ao + bo;
    if (o < 0.001) return 'rgba(0,0,0,0)';
    return (
      'rgba(' +
      Math.round((a[0] * ao + b[0] * bo) / o) +
      ',' +
      Math.round((a[1] * ao + b[1] * bo) / o) +
      ',' +
      Math.round((a[2] * ao + b[2] * bo) / o) +
      ',' +
      Math.round(o * 1000) / 1000 +
      ')'
    );
  }
  function paintPart(el, fillA, fillB, strokeA, strokeB, t) {
    if (!el) return;
    if (fillA && fillB) {
      el.style.setProperty('fill', mixColor(fillA, fillB, t), 'important');
      el.style.setProperty('fill-opacity', '1', 'important');
    }
    if (strokeA && strokeB) el.style.setProperty('stroke', mixColor(strokeA, strokeB, t), 'important');
  }

  function litLayer(el, kind) {
    var key = kind === 'back' ? '_litBack' : '_litOver';
    var node = el[key];
    if (!node) {
      node = el.ownerDocument.createElementNS('http://www.w3.org/2000/svg', 'path');
      node.setAttribute('class', kind === 'back' ? 'lit-back' : 'lit-over');
      el.parentNode.insertBefore(node, el);
      el[key] = node;
    }
    var d = el.getAttribute('d');
    if (d) node.setAttribute('d', d);
    var tr = el.getAttribute('transform');
    if (tr) node.setAttribute('transform', tr);
    else node.removeAttribute('transform');
    node.style.setProperty('stroke', 'none', 'important');
    node.style.setProperty('pointer-events', 'none', 'important');
    node.style.setProperty('transition', 'none', 'important');
    return node;
  }
  function paintStack(el, strokeA, strokeB, t, alpha) {
    if (!el || !el.parentNode) return;
    var back = litLayer(el, 'back');
    var over = litLayer(el, 'over');
    if (alpha < 0) alpha = 0;
    back.style.setProperty('fill', '#112237', 'important');
    back.style.setProperty('fill-opacity', '1', 'important');
    over.style.setProperty('fill', '#00d9c5', 'important');
    over.style.setProperty('fill-opacity', String(Math.round(alpha * 1000) / 1000), 'important');
    el.style.setProperty('fill', 'none', 'important');
    el.style.setProperty('fill-opacity', '1', 'important');
    if (strokeA && strokeB) el.style.setProperty('stroke', mixColor(strokeA, strokeB, t), 'important');
  }
  function paintGreenOver(el, alpha) {
    if (!el || !el.parentNode) return;
    var over = litLayer(el, 'over');
    if (alpha < 0) alpha = 0;
    over.style.setProperty('fill', '#00d9c5', 'important');
    over.style.setProperty('fill-opacity', String(Math.round(alpha * 1000) / 1000), 'important');
    el.style.setProperty('fill', 'none', 'important');
  }
  function clearOver(el) {
    if (!el) return;
    if (el._litBack && el._litBack.parentNode) el._litBack.parentNode.removeChild(el._litBack);
    if (el._litOver && el._litOver.parentNode) el._litOver.parentNode.removeChild(el._litOver);
    el._litBack = null;
    el._litOver = null;
  }
  function clearPart(el) {
    if (!el) return;
    el.style.removeProperty('fill');
    el.style.removeProperty('stroke');
    el.style.removeProperty('fill-opacity');
  }
  function smoothStep(u) {
    if (u < 0) u = 0;
    if (u > 1) u = 1;
    return u * u * (3 - 2 * u);
  }
  function makeBreath() {
    return {
      period: 6800 + Math.random() * 2400,
      offset: Math.random() * 9200,
      rise: 1800,
      fall: 2200,
    };
  }
  function breathAt(now, spec) {
    if (reducedMotion()) return 0;
    var t = (now + spec.offset) % spec.period;
    if (t < spec.rise) return 0.8 * smoothStep(t / spec.rise);
    if (t < spec.rise + spec.fall) return 0.8 * (1 - smoothStep((t - spec.rise) / spec.fall));
    return 0;
  }
  function litAmount(tw, now, spec) {
    var hover = tval(tw, now);
    var breath = breathAt(now, spec);
    return breath + (1 - breath) * hover;
  }
  var breathEyes = makeBreath();
  var breathButton = makeBreath();
  var breathTap = makeBreath();
  var hoverLit = tween(0, 280);
  var tapLit = tween(0, 700);
  var nightDrawn = false;
  var screenFace = fig.querySelector('.lit-screen');

  function paint(lit) {
    figBody.classList.toggle('hi', lit);
    figTop.classList.toggle('hi', lit);
    var plates = g.querySelectorAll('.lit-plate, .lit-edge, .lit-line, .lit-screen, .lit-top, .lit-stud');
    for (var pi = 0; pi < plates.length; pi++) plates[pi].classList.toggle('is-lit', lit);
    rider.body.sil.classList.toggle('hi', lit);
    cap.sil.classList.toggle('hi', lit);
    eyeA.classList.add('glow');
    eyeB.classList.add('glow');
    eyeA.classList.toggle('is-lit', lit);
    eyeB.classList.toggle('is-lit', lit);
    eyeA.style.fill = lit ? 'rgba(0, 217, 197, 0.5)' : 'none';
    eyeB.style.fill = lit ? 'rgba(0, 217, 197, 0.5)' : 'none';
    for (let i = 0; i < tapParts.length; i++) {
      tapParts[i].classList.toggle('is-lit', lit);
      tapParts[i].style.fill = lit ? 'rgba(0, 217, 197, 0.5)' : '#9D9DA5';
      tapParts[i].style.fillOpacity = lit ? '1' : '0.3';
    }
  }

  function stripNightLit() {
    var nodes = g.querySelectorAll('.is-lit');
    var i;
    for (i = 0; i < nodes.length; i++) nodes[i].classList.remove('is-lit');
    figBody.classList.remove('hi');
    figTop.classList.remove('hi');
    rider.body.sil.classList.remove('hi');
    cap.sil.classList.remove('hi');
  }
  function paintNight(now) {
    nightDrawn = true;
    if (hoverLit.to !== (hovering ? 1 : 0)) {
      tset(hoverLit, hovering ? 1 : 0, now, 0);
      tset(tapLit, hovering ? 1 : 0, now, 0);
    }
    var monitor = litAmount(hoverLit, now, breathEyes);
    var button = litAmount(hoverLit, now, breathButton);
    var tap = litAmount(tapLit, now, breathTap);
    var i;
    paintPart(eyeA, G30, G, EDGE, EDGE0, monitor);
    paintPart(eyeB, G30, G, EDGE, EDGE0, monitor);
    paintPart(screenFace, CLEAR, G20, EDGE, G50, monitor);
    paintStack(keys[2].el.sil, EDGE, G, button, 0.3 * button);
    paintPart(keys[2].el.cr, null, null, LO, G50, button);
    for (i = 0; i < tapParts.length; i++) paintPart(tapParts[i], G30, G, null, null, tap);
    paintPart(loose.topFace, CLEAR, G20, CLEAR, G50, tap);
    for (i = 0; i < loose.tops.length; i++) {
      paintStack(loose.tops[i].el.sil, EDGE, G50, tap, 0.2 * tap);
      paintPart(loose.tops[i].el.cr, null, null, LO, G50, tap);
    }
    stripNightLit();
  }
  function clearNight() {
    var list = [eyeA, eyeB, screenFace, keys[2].el.sil, keys[2].el.cr, loose.topFace];
    var i;
    for (i = 0; i < tapParts.length; i++) list.push(tapParts[i]);
    for (i = 0; i < loose.tops.length; i++) {
      list.push(loose.tops[i].el.sil);
      list.push(loose.tops[i].el.cr);
    }
    for (i = 0; i < list.length; i++) {
      clearOver(list[i]);
      clearPart(list[i]);
    }
  }
  const board = register(stage, function (_dt, now) {
    if (settling && tdone(robotDown, now) && tdone(tapDown, now)) {
      settling = false;
      floatEpoch = now;
    }
    const robotZ = floatAt(now, lift, 0, robotDown);
    const tapZ = floatAt(now, tapLift, Math.PI, tapDown);
    const seat = H + robotZ;
    draw(base, 0);
    draw(rider, seat);
    drawBtns(seat + H);
    drawMonitor(seat + H + STUD);
    draw(loose, 0);
    var capSink = 0;
    if (hovering) {
      var capBox = svg.getBoundingClientRect();
      var capVb = svg.viewBox && svg.viewBox.baseVal;
      if (capBox.height && capVb && capVb.height) {
        capSink = (9 * capVb.height) / capBox.height / (C.S * Math.sqrt(1 - C.k * C.k));
      }
    }
    drawCap(H + STUD + tapZ - capSink);
    if (isNight()) paintNight(now);
    else {
      if (nightDrawn) {
        clearNight();
        nightDrawn = false;
      }
      paint(hovering);
    }
    if (reducedMotion()) return hovering && (!tdone(robotDown, now) || !tdone(tapDown, now));
    return true;
  });
  bag.add(board.unregister);

  function setHover(on) {
    if (on === hovering) return;
    const now = performance.now();
    const robotNow = floatAt(now, lift, 0, robotDown);
    const tapNow = floatAt(now, tapLift, Math.PI, tapDown);
    hovering = on;
    settling = !on;
    robotDown.from = robotNow;
    robotDown.to = on ? 0 : lift;
    robotDown.t0 = now;
    tapDown.from = tapNow;
    tapDown.to = on ? 0 : tapLift;
    tapDown.t0 = now;
    var aiTile = stage.closest && stage.closest('.hero') && stage.closest('.hero').querySelector('.studio-tile--ai');
    if (aiTile) aiTile.classList.toggle('is-linked', !!(on && isNight()));
    if (isNight()) {
      tset(hoverLit, on ? 1 : 0, now, 0);
      tset(tapLit, on ? 1 : 0, now, 0);
    } else paint(on);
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
  return {
    set: function (v) {
      lift = v;
      tapLift = Math.max(0, lift - 4);
      if (!hovering) board.wake();
    },
    destroy: bag.dispose,
  };
}

hairline({
  name: 'bricks',
  means: '上面的乐高小方块还在，上面叠着一台朝右的方块显示器。',
  rules: [1, 5, 8, 9],
  range: [8, 13, 18],
  tour: [[158, 125], [229, 128], [242, 234], null],
  mount: mount,
});
