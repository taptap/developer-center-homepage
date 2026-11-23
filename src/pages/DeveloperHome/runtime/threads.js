/* Threads wave. Shader adapted from React Bits. */
function mountThreads(container, canvas, options) {
  var settings = {
    color: '#2cffe2',
    accent: '#b0baff',
    amplitude: 4,
    distance: 0.4,
    lineCount: 90,
    thickness: 0.6,
    softness: 1.3,
    speed: 0.15,
    waves: 1.05,
    split: 0,
    fray: 0.5,
    angle: -2,
    taper: 1,
    brightness: 2,
    opacity: 0.5,
    headroom: 0,
    timeOffset: 0,
    fan: 0,
    seed: 0,
    parting: 0,
    fade: 0,
    paused: false,
    enableMouseInteraction: false,
  };
  if (options) {
    var optKey;
    for (optKey in options) {
      if (options.hasOwnProperty(optKey) && options[optKey] !== undefined) settings[optKey] = options[optKey];
    }
  }

  function frameOf(w, h) {
    var radians = (settings.angle * Math.PI) / 180;
    var cos = Math.cos(radians);
    var sin = Math.sin(radians);
    var headroom = Number(settings.headroom) || 0;
    var across = Math.abs(w * sin) + Math.abs(h * cos);
    if (headroom > 0) across = across / (1 + headroom * 2);
    return {
      cos: cos,
      sin: sin,
      length: Math.abs(w * cos) + Math.abs(h * sin),
      across: across,
    };
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function parseColor(value) {
    if (value && typeof value === 'object' && typeof value.length === 'number') {
      return [clamp(Number(value[0]), 0, 1), clamp(Number(value[1]), 0, 1), clamp(Number(value[2]), 0, 1)];
    }
    var hex = String(value || '').replace('#', '');
    if (hex.length === 3) {
      hex = hex.charAt(0) + hex.charAt(0) + hex.charAt(1) + hex.charAt(1) + hex.charAt(2) + hex.charAt(2);
    }
    var n = parseInt(hex, 16);
    if (isNaN(n) || hex.length !== 6) return [1, 1, 1];
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  settings.color = parseColor(settings.color);
  settings.accent = settings.accent == null ? settings.color : parseColor(settings.accent);

  function smoothstep(edge0, edge1, x) {
    var span = edge1 - edge0;
    if (span === 0) return x < edge0 ? 0 : 1;
    var t = clamp((x - edge0) / span, 0, 1);
    return t * t * (3 - 2 * t);
  }

  function fract(n) {
    return n - Math.floor(n);
  }

  function perlin2(x, y) {
    var pix = Math.floor(x);
    var piy = Math.floor(y);
    var pf = [x - pix, y - piy, x - (pix + 1), y - (piy + 1)];
    var pt = [pix, piy, pix + 1, piy + 1];
    var i;
    for (i = 0; i < 4; i++) pt[i] = pt[i] - Math.floor(pt[i] * (1 / 71)) * 71;
    pt[0] += 26;
    pt[1] += 161;
    pt[2] += 26;
    pt[3] += 161;
    pt[0] *= pt[0];
    pt[1] *= pt[1];
    pt[2] *= pt[2];
    pt[3] *= pt[3];
    var pp = [pt[0] * pt[1], pt[2] * pt[1], pt[0] * pt[3], pt[2] * pt[3]];
    var hashX = [
      fract(pp[0] * (1 / 951.135664)),
      fract(pp[1] * (1 / 951.135664)),
      fract(pp[2] * (1 / 951.135664)),
      fract(pp[3] * (1 / 951.135664)),
    ];
    var hashY = [
      fract(pp[0] * (1 / 642.949883)),
      fract(pp[1] * (1 / 642.949883)),
      fract(pp[2] * (1 / 642.949883)),
      fract(pp[3] * (1 / 642.949883)),
    ];
    var gradX = [hashX[0] - 0.49999, hashX[1] - 0.49999, hashX[2] - 0.49999, hashX[3] - 0.49999];
    var gradY = [hashY[0] - 0.49999, hashY[1] - 0.49999, hashY[2] - 0.49999, hashY[3] - 0.49999];
    var pfmin = [pf[0], pf[2], pf[0], pf[2]];
    var pfyy = [pf[1], pf[1], pf[3], pf[3]];
    var grad = [0, 0, 0, 0];
    for (i = 0; i < 4; i++) {
      var len = Math.sqrt(gradX[i] * gradX[i] + gradY[i] * gradY[i]) || 1;
      grad[i] = (1 / len) * (gradX[i] * pfmin[i] + gradY[i] * pfyy[i]) * 1.414213562373095;
    }
    var blendX = pf[0] * pf[0] * pf[0] * (pf[0] * (pf[0] * 6 - 15) + 10);
    var blendY = pf[1] * pf[1] * pf[1] * (pf[1] * (pf[1] * 6 - 15) + 10);
    var blend2 = [blendX, blendY, 1 - blendX, 1 - blendY];
    return (
      grad[0] * blend2[2] * blend2[3] +
      grad[1] * blend2[0] * blend2[3] +
      grad[2] * blend2[2] * blend2[1] +
      grad[3] * blend2[0] * blend2[1]
    );
  }

  var LINE_VERTEX = [
    '#version 300 es',
    'precision highp float;',
    'in vec2 aPoint;',
    'uniform float uTime;',
    'uniform vec2 uResolution;',
    'uniform vec2 uFrame;',
    'uniform float uAmplitude;',
    'uniform float uDistance;',
    'uniform float uFan;',
    'uniform vec2 uMouse;',
    'uniform float uCount;',
    'uniform float uThickness;',
    'uniform float uSoftness;',
    'uniform float uWaves;',
    'uniform float uSplit;',
    'uniform float uFray;',
    'uniform float uSeed;',
    'uniform vec2 uTurn;',
    'uniform vec4 uPart;',
    'uniform float uTaper;',
    'out float vEdge;',
    'out float vBand;',
    'out float vDraw;',
    'out float vAlpha;',
    'out float vIndex;',
    'float Perlin2D(vec2 P) {',
    '  vec2 Pi = floor(P);',
    '  vec4 Pf_Pfmin1 = P.xyxy - vec4(Pi, Pi + 1.0);',
    '  vec4 Pt = vec4(Pi.xy, Pi.xy + 1.0);',
    '  Pt = Pt - floor(Pt * (1.0 / 71.0)) * 71.0;',
    '  Pt += vec2(26.0, 161.0).xyxy;',
    '  Pt *= Pt;',
    '  Pt = Pt.xzxz * Pt.yyww;',
    '  vec4 hash_x = fract(Pt * (1.0 / 951.135664));',
    '  vec4 hash_y = fract(Pt * (1.0 / 642.949883));',
    '  vec4 grad_x = hash_x - 0.49999;',
    '  vec4 grad_y = hash_y - 0.49999;',
    '  vec4 grad_results = inversesqrt(grad_x * grad_x + grad_y * grad_y) * (grad_x * Pf_Pfmin1.xzxz + grad_y * Pf_Pfmin1.yyww);',
    '  grad_results *= 1.4142135623730950;',
    '  vec2 blend = Pf_Pfmin1.xy * Pf_Pfmin1.xy * Pf_Pfmin1.xy * (Pf_Pfmin1.xy * (Pf_Pfmin1.xy * 6.0 - 15.0) + 10.0);',
    '  vec4 blend2 = vec4(blend, vec2(1.0 - blend));',
    '  return dot(grad_results, blend2.zxzx * blend2.wwyy);',
    '}',
    'void main() {',
    '  float perc = float(gl_InstanceID) / uCount;',
    '  float x = aPoint.x;',
    '  float pixel = 1.0 / max(uResolution.x, uResolution.y);',
    '  float splitPoint = uSplit + perc * uFray;',
    '  float amplitudeNormal = smoothstep(splitPoint, max(0.7, splitPoint + 0.2), x);',
    '  float finalAmplitude = amplitudeNormal * 0.5 * uAmplitude * (1.0 + (uMouse.y - 0.5) * 0.2);',
    '  float timeScaled = uTime / 10.0 + (uMouse.x - 0.5);',
    '  float blur = smoothstep(splitPoint, splitPoint + 0.05, x) * perc;',
    '  float xnoise = mix(',
    '    Perlin2D(vec2(timeScaled * 2.5 + uSeed, (x * uWaves + perc) * 2.5)),',
    '    Perlin2D(vec2(timeScaled * 3.5 + uSeed, (x * uWaves + timeScaled) * 3.5)) / 1.5,',
    '    x * 0.3',
    '  );',
    '  float open = 1.0 - uFan * (1.0 - smoothstep(0.0, 0.62, x));',
    '  float y = 0.5 + (perc - 0.5) * uDistance * (0.42 + 0.58 * open) + xnoise / 2.0 * finalAmplitude;',
    '  vec2 local = vec2((x - 0.5) * uFrame.x, (y - 0.5) * uFrame.y);',
    '  if (uPart.z > 0.0) {',
    '    vec2 delta = local - uPart.xy;',
    '    float reach = uPart.w;',
    '    float pull = exp(-dot(delta, delta) / (reach * reach));',
    '    local.y += delta.y * pull * uPart.z;',
    '  }',
    '  float width = 7.0 * uThickness * pixel * (1.0 - perc);',
    '  float band = (width / 2.0 + 10.0 * uSoftness * pixel * blur) * uFrame.y;',
    '  float draw = max(band, 1.0);',
    '  local.y += aPoint.y * draw;',
    '  vec2 turned = vec2(local.x * uTurn.x - local.y * uTurn.y, local.x * uTurn.y + local.y * uTurn.x);',
    '  gl_Position = vec4(turned / (uResolution * 0.5), 0.0, 1.0);',
    '  vEdge = aPoint.y * draw;',
    '  vBand = band;',
    '  vDraw = draw;',
    '  vAlpha = 1.0 - smoothstep(0.0, 1.0, pow(perc, 0.3)) * uTaper;',
    '  vIndex = perc;',
    '}',
  ].join('\n');

  var LINE_FRAGMENT = [
    '#version 300 es',
    'precision highp float;',
    'in float vEdge;',
    'in float vBand;',
    'in float vDraw;',
    'in float vAlpha;',
    'in float vIndex;',
    'uniform vec3 uColor;',
    'uniform vec3 uAccent;',
    'out vec4 outColor;',
    'void main() {',
    '  float coverage = (1.0 - smoothstep(0.0, vDraw, abs(vEdge))) * (vBand / vDraw) * vAlpha;',
    '  outColor = vec4(mix(uColor, uAccent, vIndex) * coverage, coverage);',
    '}',
  ].join('\n');

  var SCREEN_VERTEX = [
    '#version 300 es',
    'in vec2 aPosition;',
    'out vec2 vUv;',
    'void main() {',
    '  vUv = aPosition * 0.5 + 0.5;',
    '  gl_Position = vec4(aPosition, 0.0, 1.0);',
    '}',
  ].join('\n');

  var SCREEN_FRAGMENT = [
    '#version 300 es',
    'precision highp float;',
    'in vec2 vUv;',
    'uniform sampler2D uLines;',
    'uniform vec2 uResolution;',
    'uniform float uFade;',
    'uniform float uOpacity;',
    'uniform float uCurve;',
    'out vec4 outColor;',
    'float smootherstep(float edge, float x) {',
    '  float t = clamp(x / edge, 0.0, 1.0);',
    '  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);',
    '}',
    'void main() {',
    '  vec4 lines = texture(uLines, vUv);',
    '  float alpha = lines.a;',
    '  vec3 color = alpha > 0.0001 ? lines.rgb / alpha : vec3(0.0);',
    '  float mask = uOpacity;',
    '  if (uFade > 0.0) {',
    '    vec2 px = vUv * uResolution;',
    '    float edge = uFade * min(uResolution.x, uResolution.y) * 0.5;',
    '    mask *= smootherstep(edge, px.x) * smootherstep(edge, uResolution.x - px.x);',
    '    mask *= smootherstep(edge, px.y) * smootherstep(edge, uResolution.y - px.y);',
    '  }',
    '  outColor = vec4(color * pow(alpha, uCurve), alpha) * mask;',
    '}',
  ].join('\n');

  function compile(gl, type, source) {
    var shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    gl.deleteShader(shader);
    return null;
  }

  function link(gl, vertexSource, fragmentSource) {
    var vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
    var fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
    var program = gl.createProgram();
    if (!vertex || !fragment || !program) return null;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
    gl.deleteProgram(program);
    return null;
  }

  function locate(gl, program, names) {
    var result = {};
    var i;
    for (i = 0; i < names.length; i++) result[names[i]] = gl.getUniformLocation(program, names[i]);
    return result;
  }

  function startWebGL(container, canvas) {
    var gl = canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
    });
    if (!gl) return false;
    var lineProgram = link(gl, LINE_VERTEX, LINE_FRAGMENT);
    var screenProgram = link(gl, SCREEN_VERTEX, SCREEN_FRAGMENT);
    if (!lineProgram || !screenProgram) return false;

    var lineUniforms = locate(gl, lineProgram, [
      'uTime',
      'uResolution',
      'uFrame',
      'uAmplitude',
      'uDistance',
      'uMouse',
      'uCount',
      'uThickness',
      'uSoftness',
      'uWaves',
      'uSplit',
      'uFray',
      'uFan',
      'uSeed',
      'uTurn',
      'uPart',
      'uTaper',
      'uColor',
      'uAccent',
    ]);
    var screenUniforms = locate(gl, screenProgram, ['uLines', 'uResolution', 'uFade', 'uOpacity', 'uCurve']);
    var lineVao = gl.createVertexArray();
    var lineBuffer = gl.createBuffer();
    gl.bindVertexArray(lineVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, lineBuffer);
    var pointLocation = gl.getAttribLocation(lineProgram, 'aPoint');
    gl.enableVertexAttribArray(pointLocation);
    gl.vertexAttribPointer(pointLocation, 2, gl.FLOAT, false, 0, 0);

    var screenVao = gl.createVertexArray();
    var screenBuffer = gl.createBuffer();
    gl.bindVertexArray(screenVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, screenBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var positionLocation = gl.getAttribLocation(screenProgram, 'aPosition');
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    var target = gl.createTexture();
    var framebuffer = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, target);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    var reduce = false;
    if (window.matchMedia) {
      var media = window.matchMedia('(prefers-reduced-motion: reduce)');
      reduce = !!(media && media.matches);
    }
    var state = {
      time: Number(settings.timeOffset) || 0,
      width: 1,
      height: 1,
      segments: 0,
      mouse: [0.5, 0.5],
      targetMouse: [0.5, 0.5],
      pointer: [0, 0],
      targetPointer: [0, 0],
      presence: 0,
      inside: false,
    };
    var raf = 0;
    var last = 0;
    var visible = true;
    var alive = true;
    var color = settings.color;

    function buildStrip(segments) {
      if (segments === state.segments) return;
      state.segments = segments;
      var points = new Float32Array((segments + 1) * 4);
      var i;
      for (i = 0; i <= segments; i++) {
        var u = i / segments;
        points[i * 4] = u;
        points[i * 4 + 1] = -1;
        points[i * 4 + 2] = u;
        points[i * 4 + 3] = 1;
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, lineBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
    }

    function render() {
      var w = canvas.width;
      var h = canvas.height;
      var frame = frameOf(w, h);
      var cos = frame.cos;
      var sin = frame.sin;
      var length = frame.length;
      var across = frame.across;
      var scale = w / state.width;
      var mouse = settings.enableMouseInteraction ? state.mouse : [0.5, 0.5];
      var strength = settings.parting * state.presence * 2;
      var px = state.pointer[0] * scale;
      var py = state.pointer[1] * scale;
      var local = [px * cos + py * sin, -px * sin + py * cos];
      gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(lineProgram);
      gl.uniform1f(lineUniforms.uTime, state.time);
      gl.uniform2f(lineUniforms.uResolution, w, h);
      gl.uniform2f(lineUniforms.uFrame, length, across);
      gl.uniform1f(lineUniforms.uAmplitude, settings.amplitude);
      gl.uniform1f(lineUniforms.uDistance, settings.distance);
      gl.uniform2f(lineUniforms.uMouse, mouse[0], mouse[1]);
      gl.uniform1f(lineUniforms.uCount, settings.lineCount);
      gl.uniform1f(lineUniforms.uThickness, settings.thickness);
      gl.uniform1f(lineUniforms.uSoftness, settings.softness);
      gl.uniform1f(lineUniforms.uWaves, settings.waves);
      gl.uniform1f(lineUniforms.uSplit, settings.split);
      gl.uniform1f(lineUniforms.uFray, settings.fray);
      gl.uniform1f(lineUniforms.uFan, Number(settings.fan) || 0);
      gl.uniform1f(lineUniforms.uSeed, settings.seed * 13.37);
      gl.uniform2f(lineUniforms.uTurn, cos, sin);
      gl.uniform4f(lineUniforms.uPart, local[0], local[1], strength, Math.min(w, h) * 0.16);
      gl.uniform1f(lineUniforms.uTaper, settings.taper);
      gl.uniform3f(lineUniforms.uColor, color[0], color[1], color[2]);
      gl.uniform3f(lineUniforms.uAccent, settings.accent[0], settings.accent[1], settings.accent[2]);
      gl.bindVertexArray(lineVao);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (state.segments + 1) * 2, settings.lineCount);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, w, h);
      gl.disable(gl.BLEND);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(screenProgram);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, target);
      gl.uniform1i(screenUniforms.uLines, 0);
      gl.uniform2f(screenUniforms.uResolution, w, h);
      gl.uniform1f(screenUniforms.uFade, settings.fade);
      gl.uniform1f(screenUniforms.uOpacity, settings.opacity);
      gl.uniform1f(screenUniforms.uCurve, 2 / settings.brightness);
      gl.bindVertexArray(screenVao);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindVertexArray(null);
    }

    function frame(now) {
      raf = 0;
      if (!alive || !visible || document.hidden) return;
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      var moving = !settings.paused && !reduce;
      if (moving) state.time += dt * settings.speed;
      var follow = 1 - Math.exp(-dt * 3);
      state.mouse[0] += (state.targetMouse[0] - state.mouse[0]) * follow;
      state.mouse[1] += (state.targetMouse[1] - state.mouse[1]) * follow;
      var glide = 1 - Math.exp(-dt * 10);
      state.pointer[0] += (state.targetPointer[0] - state.pointer[0]) * glide;
      state.pointer[1] += (state.targetPointer[1] - state.pointer[1]) * glide;
      var want = state.inside && settings.parting > 0 ? 1 : 0;
      state.presence += (want - state.presence) * (1 - Math.exp(-dt * 4));
      render();
      var settling =
        Math.abs(state.targetMouse[0] - state.mouse[0]) > 0.0005 ||
        Math.abs(state.targetMouse[1] - state.mouse[1]) > 0.0005 ||
        Math.abs(state.targetPointer[0] - state.pointer[0]) > 0.05 ||
        Math.abs(state.targetPointer[1] - state.pointer[1]) > 0.05 ||
        Math.abs(want - state.presence) > 0.002;
      if (moving || settling) raf = requestAnimationFrame(frame);
      else last = 0;
    }

    function wake() {
      if (!raf && alive && visible && !document.hidden) raf = requestAnimationFrame(frame);
    }

    function resize() {
      var width = Math.max(1, container.clientWidth);
      var height = Math.max(1, container.clientHeight);
      var baseDpr = Math.min(window.devicePixelRatio || 1, 2);
      var longest = Math.max(width, height) * baseDpr;
      var dpr = longest > 1920 ? (baseDpr * 1920) / longest : baseDpr;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      state.width = width;
      state.height = height;
      gl.bindTexture(gl.TEXTURE_2D, target);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, canvas.width, canvas.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, target, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      buildStrip(clamp(Math.round(width / 3), 96, 640));
      render();
    }

    function onPointerMove(event) {
      if (!settings.enableMouseInteraction && settings.parting <= 0) return;
      var rect = container.getBoundingClientRect();
      var x = (event.clientX - rect.left) / Math.max(1, rect.width);
      var y = (event.clientY - rect.top) / Math.max(1, rect.height);
      var inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
      if (inside) {
        state.targetMouse = [x, 1 - y];
        state.targetPointer = [
          event.clientX - rect.left - rect.width / 2,
          rect.height / 2 - (event.clientY - rect.top),
        ];
        if (!state.inside && state.presence < 0.01) state.pointer = [state.targetPointer[0], state.targetPointer[1]];
      } else if (state.inside) {
        state.targetMouse = [0.5, 0.5];
      }
      state.inside = inside;
      wake();
    }

    function onPointerLeave() {
      state.inside = false;
      state.targetMouse = [0.5, 0.5];
      wake();
    }

    if (typeof ResizeObserver === 'function') {
      var resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(container);
    } else {
      window.addEventListener('resize', resize);
    }
    if (typeof IntersectionObserver === 'function') {
      var intersection = new IntersectionObserver(function (entries) {
        visible = false;
        var i;
        for (i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) visible = true;
        }
        if (visible) {
          last = 0;
          wake();
        }
      });
      intersection.observe(container);
    }
    window.addEventListener('pointermove', onPointerMove, false);
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', function () {
      last = 0;
      wake();
    });
    resize();
    wake();
    return true;
  }

  function startCanvas(container, canvas) {
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var reduce = false;
    if (window.matchMedia) {
      var media = window.matchMedia('(prefers-reduced-motion: reduce)');
      reduce = !!(media && media.matches);
    }
    var time = Number(settings.timeOffset) || 0;
    var last = 0;
    var raf = 0;
    var alive = true;

    function resize() {
      var width = Math.max(1, container.clientWidth);
      var height = Math.max(1, container.clientHeight);
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      draw();
    }

    function sample(perc, x, w, h, length, across) {
      var splitPoint = settings.split + perc * settings.fray;
      var amplitudeNormal = smoothstep(splitPoint, Math.max(0.7, splitPoint + 0.2), x);
      var finalAmplitude = amplitudeNormal * 0.5 * settings.amplitude;
      var timeScaled = time / 10;
      var n1 = perlin2(timeScaled * 2.5 + settings.seed * 13.37, (x * settings.waves + perc) * 2.5);
      var n2 = perlin2(timeScaled * 3.5 + settings.seed * 13.37, (x * settings.waves + timeScaled) * 3.5) / 1.5;
      var xnoise = n1 * (1 - x * 0.3) + n2 * (x * 0.3);
      var fan = Number(settings.fan) || 0;
      var open = 1 - fan * (1 - smoothstep(0, 0.62, x));
      var y = 0.5 + (perc - 0.5) * settings.distance * (0.42 + 0.58 * open) + (xnoise / 2) * finalAmplitude;
      var localX = (x - 0.5) * length;
      var localY = (y - 0.5) * across;
      var radians = (settings.angle * Math.PI) / 180;
      var cos = Math.cos(radians);
      var sin = Math.sin(radians);
      var turnedX = localX * cos - localY * sin;
      var turnedY = localX * sin + localY * cos;
      var pixel = 1 / Math.max(w, h);
      var blur = smoothstep(splitPoint, splitPoint + 0.05, x) * perc;
      var width = 7 * settings.thickness * pixel * (1 - perc);
      var band = (width / 2 + 10 * settings.softness * pixel * blur) * across;
      return {
        x: turnedX + w / 2,
        y: h / 2 - turnedY,
        band: band,
      };
    }

    function draw() {
      var w = canvas.width;
      var h = canvas.height;
      var frame = frameOf(w, h);
      var cos = frame.cos;
      var sin = frame.sin;
      var length = frame.length;
      var across = frame.across;
      var steps = clamp(Math.round(w / 8), 80, 220);
      var curve = 2 / settings.brightness;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      var line, i, perc, alpha, chunk, x0, x1, p, started, width;
      for (line = 0; line < settings.lineCount; line++) {
        perc = line / settings.lineCount;
        alpha = 1 - smoothstep(0, 1, Math.pow(perc, 0.3)) * settings.taper;
        alpha = Math.pow(Math.max(0, alpha), curve) * settings.opacity;
        if (alpha < 0.012) continue;
        for (chunk = 0; chunk < 8; chunk++) {
          x0 = chunk / 8;
          x1 = (chunk + 1) / 8;
          ctx.beginPath();
          started = false;
          width = 1;
          for (i = 0; i <= Math.ceil(steps / 8); i++) {
            p = sample(perc, x0 + (x1 - x0) * (i / Math.ceil(steps / 8)), w, h, length, across);
            width = p.band;
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else ctx.lineTo(p.x, p.y);
          }
          var cr = settings.color;
          var ac = settings.accent;
          var rr = Math.round((cr[0] + (ac[0] - cr[0]) * perc) * 255);
          var gg = Math.round((cr[1] + (ac[1] - cr[1]) * perc) * 255);
          var bb = Math.round((cr[2] + (ac[2] - cr[2]) * perc) * 255);
          ctx.lineWidth = Math.max(0.8, Math.min(4.5, width));
          ctx.strokeStyle = 'rgba(' + rr + ',' + gg + ',' + bb + ',' + alpha.toFixed(3) + ')';
          ctx.stroke();
        }
      }
    }

    function frame(now) {
      raf = 0;
      if (!alive || document.hidden) return;
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      if (!settings.paused && !reduce) time += dt * settings.speed;
      draw();
      raf = requestAnimationFrame(frame);
    }

    if (typeof ResizeObserver === 'function') {
      var observer = new ResizeObserver(resize);
      observer.observe(container);
    } else {
      window.addEventListener('resize', resize);
    }
    resize();
    raf = requestAnimationFrame(frame);
  }

  function webGLReady() {
    var probe = document.createElement('canvas');
    probe.width = 2;
    probe.height = 2;
    var gl = probe.getContext('webgl2', { alpha: true, antialias: false, depth: false, stencil: false });
    if (!gl) return false;
    var ok = !!(link(gl, LINE_VERTEX, LINE_FRAGMENT) && link(gl, SCREEN_VERTEX, SCREEN_FRAGMENT));
    var lose = gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    return ok;
  }

  if (!container || !canvas) return;
  if (webGLReady()) startWebGL(container, canvas);
  else startCanvas(container, canvas);
}

window.mountThreads = mountThreads;
