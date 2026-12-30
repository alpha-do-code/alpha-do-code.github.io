/* ============================================================
   PARTICULES 3D — WebGL sans bibliothèque
   Un même nuage de points change de forme à chaque section :
   globe, réseau de neurones, serveurs, conteneurs, cadenas,
   code, terminal. Coupé si le visiteur réduit les animations.
   ============================================================ */

(function () {
  "use strict";

  var canvas = document.getElementById("particules");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl) return;

  var small = window.matchMedia("(max-width: 940px)").matches;
  var N = small ? 4200 : 9000;
  var TAU = Math.PI * 2;
  var root = document.documentElement;

  /* ---------- 1. FORMES (unités : -1 à 1, y vers le bas) ---------- */

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function ball(c, r) {
    var a = rnd(0, TAU), z = rnd(-1, 1), s = Math.sqrt(1 - z * z);
    return [c[0] + Math.cos(a) * s * r, c[1] + Math.sin(a) * s * r, c[2] + z * r];
  }
  function along(a, b, blur) {
    var k = Math.random();
    return [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * k + rnd(-blur, blur); });
  }
  // un point au hasard sur les douze arêtes d'une boîte
  function boxEdge(cx, cy, cz, w, h, d) {
    var axis = Math.floor(Math.random() * 3), s = [w, h, d], p = [];
    for (var i = 0; i < 3; i++) p.push((i === axis ? rnd(-0.5, 0.5) : pick([-0.5, 0.5])) * s[i]);
    return [cx + p[0], cy + p[1], cz + p[2]];
  }

  function globe(i) {
    if (i % 6 === 0) {
      var a = rnd(0, TAU), tilt = i % 12 ? 0.42 : -0.55, r = i % 12 ? 1.3 : 1.42;
      var x = Math.cos(a) * r, z = Math.sin(a) * r;
      return [x, z * Math.sin(tilt) + rnd(-0.006, 0.006), z * Math.cos(tilt)];
    }
    var y = 1 - 2 * (i + 0.5) / N, s = Math.sqrt(1 - y * y), t = i * 2.399963;
    return [Math.cos(t) * s, y, Math.sin(t) * s];
  }

  var layers = [4, 6, 6, 3].map(function (n, l) {
    var col = [];
    for (var i = 0; i < n; i++) col.push([-1.25 + l * 0.83, (i - (n - 1) / 2) * 0.36, Math.sin(i * 2.1 + l) * 0.3]);
    return col;
  });
  function neurones() {
    var l = Math.floor(Math.random() * 4);
    if (Math.random() < 0.5) return ball(pick(layers[l]), 0.075);
    l = Math.min(l, 2);
    return along(pick(layers[l]), pick(layers[l + 1]), 0.004);
  }

  function serveurs(i) {
    var y = (i % 4 - 1.5) * 0.48;
    if (Math.random() < 0.72) return boxEdge(0, y, 0, 2, 0.36, 1);
    if (Math.random() < 0.5) return ball([-0.8 + Math.floor(rnd(0, 3)) * 0.16, y, 0.5], 0.035);
    return [rnd(0, 0.85), y + (Math.floor(rnd(0, 3)) - 1) * 0.08, 0.5];
  }

  function conteneurs(i) {
    var c = i % 8, g = 0.52;
    var x = c & 1 ? g : -g, y = c & 2 ? g : -g, z = c & 4 ? g : -g;
    if (Math.random() < 0.8) return boxEdge(x, y, z, 0.8, 0.8, 0.8);
    return [x + rnd(-0.4, 0.4), y + (Math.floor(rnd(0, 5)) - 2) * 0.16, z + pick([-0.4, 0.4])];
  }

  function cadenas() {
    if (Math.random() < 0.34) {
      var a = rnd(-Math.PI, 0), b = rnd(0, TAU), r = 0.5 + Math.cos(b) * 0.1;
      if (Math.random() < 0.3) return [pick([-0.5, 0.5]) + Math.cos(b) * 0.1, rnd(-0.45, -0.1), Math.sin(b) * 0.1];
      return [Math.cos(a) * r, -0.45 + Math.sin(a) * r, Math.sin(b) * 0.1];
    }
    if (Math.random() < 0.45) return boxEdge(0, 0.42, 0, 1.6, 1.05, 0.5);
    var x, y;
    do { x = rnd(-0.8, 0.8); y = rnd(-0.1, 0.94); }
    while (Math.hypot(x, y - 0.32) < 0.15 || (Math.abs(x) < 0.07 && y > 0.32 && y < 0.68));
    return [x, y, pick([-0.25, 0.25])];
  }

  function strokes(list, depth) {
    var total = 0;
    var len = list.map(function (s) { var d = Math.hypot(s[2] - s[0], s[3] - s[1]); total += d; return d; });
    return function () {
      var r = Math.random() * total, i = 0;
      while (r > len[i] && i < list.length - 1) { r -= len[i]; i++; }
      var s = list[i];
      return along([s[0], s[1], rnd(-depth, depth)], [s[2], s[3], 0], 0.045);
    };
  }
  var code = strokes([[-0.75, -0.6, -1.35, 0], [-1.35, 0, -0.75, 0.6], [0.3, -0.85, -0.3, 0.85], [0.75, -0.6, 1.35, 0], [1.35, 0, 0.75, 0.6]], 0.16);
  var invite = strokes([[-0.95, -0.3, -0.5, 0.08], [-0.5, 0.08, -0.95, 0.46], [-0.25, 0.48, 0.45, 0.48]], 0.05);
  function terminal() {
    if (Math.random() < 0.45) return invite();
    if (Math.random() < 0.1) return ball([-1.12 + Math.floor(rnd(0, 3)) * 0.17, -0.77, 0], 0.04);
    if (Math.random() < 0.18) return [rnd(-1.35, 1.35), -0.6, rnd(-0.05, 0.05)];
    return boxEdge(0, 0, 0, 2.7, 1.85, 0.14);
  }

  /* ---------- 2. ÉTAPES : où se pose chaque forme ---------- */

  var steps = [{ el: document.querySelector(".hero-visual"), make: globe, spin: 1 }];
  [["about", neurones], ["stack", serveurs], ["projects", conteneurs], ["method", cadenas], ["path", code], ["contact", terminal]]
    .forEach(function (s) {
      steps.push({ el: document.querySelector("#" + s[0] + " .section-head"), make: s[1], spin: s[1] === conteneurs ? 1 : 0 });
    });

  steps.forEach(function (s) {
    var data = new Float32Array(N * 3);
    for (var i = 0; i < N; i++) data.set(s.make(i), i * 3);
    s.buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, s.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  });

  /* ---------- 3. PROGRAMME ---------- */

  var VERT = [
    "attribute vec3 a; attribute vec3 b; attribute float r;",
    "uniform vec2 res, cA, cB, mouse; uniform float sA, sB, rA, rB, k, t, dpr;",
    "varying float light, tint;",
    "vec3 turn(vec3 p, float y) {",
    "  float c = cos(y), s = sin(y); p = vec3(p.x*c + p.z*s, p.y, p.z*c - p.x*s);",
    "  c = cos(-.32); s = sin(-.32); return vec3(p.x, p.y*c - p.z*s, p.y*s + p.z*c);",
    "}",
    "void main() {",
    "  float q = smoothstep(r*.4, .6 + r*.4, k);",
    "  vec3 pa = turn(a, rA), pb = turn(b, rB);",
    "  vec2 xa = cA + pa.xy * sA / (1. - pa.z*.22), xb = cB + pb.xy * sB / (1. - pb.z*.22);",
    "  float fly = sin(q*3.14159), h = r*97.;",
    "  vec2 p = mix(xa, xb, q) + vec2(sin(h*7. + t), cos(h*11. + t*.8)) * fly * (60. + 220.*fract(h));",
    "  p += vec2(sin(t*.9 + h), cos(t*.7 + h*1.7)) * 1.2;",
    "  vec2 d = p - mouse; float m = length(d);",
    "  p += d / max(m, 1.) * 38. * smoothstep(110., 0., m);",
    "  float z = mix(pa.z, pb.z, q);",
    "  light = .3 + .7 * smoothstep(-1.1, 1.1, z) + fly*.3; tint = step(.86, fract(h*3.7));",
    "  gl_PointSize = (1.3 + 1.1*fract(h*5.3) + .8*smoothstep(-.5, 1., z)) * dpr;",
    "  gl_Position = vec4(p.x/res.x*2. - 1., 1. - p.y/res.y*2., 0., 1.);",
    "}"
  ].join("\n");
  var FRAG = [
    "precision mediump float; varying float light, tint; uniform vec3 col, col2; uniform float power;",
    "void main() {",
    "  float d = length(gl_PointCoord - .5); float al = smoothstep(.5, .1, d) * light * power;",
    "  gl_FragColor = vec4(mix(col, col2, tint) * al, al);",
    "}"
  ].join("\n");

  function shader(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    return s;
  }
  var prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);

  var U = {};
  ["res", "cA", "cB", "mouse", "sA", "sB", "rA", "rB", "k", "t", "dpr", "col", "col2", "power"].forEach(function (n) {
    U[n] = gl.getUniformLocation(prog, n);
  });
  var A = gl.getAttribLocation(prog, "a"), B = gl.getAttribLocation(prog, "b"), R = gl.getAttribLocation(prog, "r");
  [A, B, R].forEach(function (l) { gl.enableVertexAttribArray(l); });
  var seeds = new Float32Array(N);
  for (var i = 0; i < N; i++) seeds[i] = Math.random();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
  gl.vertexAttribPointer(R, 1, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);

  /* ---------- 4. COULEUR, TAILLE, POINTEUR ---------- */

  function paint() {
    var light = root.getAttribute("data-theme") === "light";
    gl.blendFunc(gl.ONE, light ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE);
    if (light) { gl.uniform3f(U.col, 0.06, 0.36, 0.84); gl.uniform3f(U.col2, 0.03, 0.18, 0.5); }
    else { gl.uniform3f(U.col, 0.2, 0.5, 1); gl.uniform3f(U.col2, 0.8, 0.9, 1); }
  }
  paint();
  new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ["data-theme"] });

  var W = 0, H = 0, dpr = 1;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(U.res, W, H);
    gl.uniform1f(U.dpr, dpr);
  }
  size();
  window.addEventListener("resize", size);

  var mouse = { x: -9999, y: -9999, sway: 0 }, sway = 0;
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    window.addEventListener("pointermove", function (e) {
      mouse.x = e.clientX; mouse.y = e.clientY; mouse.sway = e.clientX / W - 0.5;
    }, { passive: true });
  }

  /* ---------- 5. BOUCLE ---------- */

  function place(i) {
    var r = steps[i].el.getBoundingClientRect();
    if (i === 0) return { x: r.left + r.width / 2, y: r.top + r.height / 2, s: r.width * 0.47 };
    if (W <= 940) return { x: W / 2, y: r.top + 82, s: i === 3 ? 60 : 72 };
    return { x: r.left + r.width * 0.83, y: r.top + r.height / 2, s: 118 };
  }
  function clamp(v) { return Math.max(0, Math.min(1, v)); }

  var raf = 0, t0 = performance.now();
  function frame(now) {
    raf = requestAnimationFrame(frame);
    var t = (now - t0) / 1000, cur = 0, k = 1;
    for (var i = steps.length - 1; i > 0; i--) {
      var p = clamp((H * 1.05 - place(i).y) / (H * 0.5));
      if (p > 0) { cur = i; k = p; break; }
    }
    var from = Math.max(cur - 1, 0), a = place(from), b = place(cur);
    // au chargement, le globe se construit depuis un nuage dispersé
    if (cur === 0) { k = clamp(t / 2.2); a = { x: a.x, y: a.y, s: a.s * 4 }; }
    else a.y = Math.max(a.y, -H * 0.25);

    // rien à dessiner quand la forme est sortie de l'écran
    gl.clear(gl.COLOR_BUFFER_BIT);
    if (k >= 1 && (b.y < -b.s * 2.2 || b.y > H + b.s * 2.2)) return;

    sway += (mouse.sway - sway) * 0.06;
    function angle(s) { return s.spin ? t * 0.22 + sway * 1.2 : Math.sin(t * 0.5) * 0.5 + sway * 1.4; }

    gl.bindBuffer(gl.ARRAY_BUFFER, steps[from].buffer); gl.vertexAttribPointer(A, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, steps[cur].buffer); gl.vertexAttribPointer(B, 3, gl.FLOAT, false, 0, 0);
    gl.uniform2f(U.cA, a.x, a.y); gl.uniform2f(U.cB, b.x, b.y);
    gl.uniform1f(U.sA, a.s); gl.uniform1f(U.sB, b.s);
    gl.uniform1f(U.rA, angle(steps[from])); gl.uniform1f(U.rB, angle(steps[cur]));
    gl.uniform1f(U.k, k); gl.uniform1f(U.t, t);
    gl.uniform2f(U.mouse, mouse.x, mouse.y);
    gl.uniform1f(U.power, 0.8);
    gl.drawArrays(gl.POINTS, 0, N);
  }
  function sync() {
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
    else if (!raf) raf = requestAnimationFrame(frame);
  }
  document.addEventListener("visibilitychange", sync);
  canvas.addEventListener("webglcontextlost", function () { cancelAnimationFrame(raf); canvas.hidden = true; });
  sync();
})();
