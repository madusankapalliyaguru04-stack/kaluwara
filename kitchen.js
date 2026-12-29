/* Kaluwara: the mud-wall kitchen and the curry you cook in it. Everything here is drawn, no photos. */
(() => {
  const $ = id => document.getElementById(id);
  const stage = $("kitchen"), slot = $("slot"), wall = $("wall"), pot = $("pot"), g = pot.getContext("2d");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  let seed = 11;
  const R = (a = 0, b = 1) => { seed = seed * 16807 % 2147483647; return a + (b - a) * seed / 2147483647; };
  const pick = a => a[R(0, a.length) | 0];

  /* ---------- Shapes shared by the shelf and the hearth ---------- */
  const oval = (c, x, y, rx, ry, f, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); c.fill(); };
  const potShape = (c, x, y, r) => {
    c.beginPath(); c.moveTo(x - r * .9, y);
    c.bezierCurveTo(x - r * .8, y + r * .13, x - r * 1.14, y + r * .2, x - r * 1.14, y + r * .55);
    c.bezierCurveTo(x - r * 1.14, y + r * 1.02, x - r * .52, y + r * 1.2, x, y + r * 1.2);
    c.bezierCurveTo(x + r * .52, y + r * 1.2, x + r * 1.14, y + r * 1.02, x + r * 1.14, y + r * .55);
    c.bezierCurveTo(x + r * 1.14, y + r * .2, x + r * .8, y + r * .13, x + r * .9, y); c.closePath();
  };
  const clay = (c, x, y, r, lit = .6) => {
    const b = c.createLinearGradient(x - r * 1.1, 0, x + r * 1.1, 0);
    b.addColorStop(0, "#6d2f17"); b.addColorStop(lit - .25, "#c26236"); b.addColorStop(lit, "#d97b48"); b.addColorStop(1, "#5b2411");
    potShape(c, x, y, r); c.fillStyle = b; c.fill();
  };
  const lidded = (c, x, y, r) => {
    oval(c, x, y + r * 1.17, r * 1.15, r * .16, "#1a0a0488"); clay(c, x, y, r, .62);
    c.fillStyle = "#8a4021"; c.beginPath(); c.ellipse(x, y, r * .98, r * .2, 0, 0, TAU); c.fill();
    const l = c.createLinearGradient(x - r, 0, x + r, 0); l.addColorStop(0, "#7a371b"); l.addColorStop(.6, "#d57a49"); l.addColorStop(1, "#6b2c14");
    c.fillStyle = l; c.beginPath(); c.moveTo(x - r * .95, y - r * .02); c.bezierCurveTo(x - r * .8, y - r * .4, x - r * .3, y - r * .52, x - r * .12, y - r * .54); c.lineTo(x + r * .12, y - r * .54); c.bezierCurveTo(x + r * .3, y - r * .52, x + r * .8, y - r * .4, x + r * .95, y - r * .02); c.ellipse(x, y - r * .02, r * .95, r * .18, 0, 0, Math.PI); c.fill();
    oval(c, x, y - r * .6, r * .2, r * .11, "#c86d3e"); oval(c, x + r * .03, y - r * .63, r * .13, r * .05, "#eb9a68");
  };
  const pineapple = (c, x, y, s) => {
    for (let i = 0; i < 15; i++) { const a = -Math.PI / 2 + (i - 7) * .17 * (1 - (i % 3) * .16), l = s * (1.25 - Math.abs(i - 7) * .07); c.fillStyle = i % 2 ? "#4c7d35" : "#2f5a2a"; c.beginPath(); c.moveTo(x - s * .13, y - s * 1.05); c.quadraticCurveTo(x + Math.cos(a) * l * .5 - s * .09, y - s + Math.sin(a) * l * .6, x + Math.cos(a) * l * .95, y - s + Math.sin(a) * l * .9); c.quadraticCurveTo(x + Math.cos(a) * l * .5 + s * .1, y - s + Math.sin(a) * l * .4, x + s * .13, y - s * 1.05); c.fill(); }
    oval(c, x, y + s * .02, s * .75, s * .14, "#1a0a0488");
    c.save(); c.beginPath(); c.ellipse(x, y - s * .55, s * .5, s * .62, 0, 0, TAU); c.clip();
    const b = c.createLinearGradient(x - s * .5, 0, x + s * .5, 0); b.addColorStop(0, "#9a5a16"); b.addColorStop(.6, "#e3a02c"); b.addColorStop(1, "#8a4b12"); c.fillStyle = b; c.fillRect(x - s, y - s * 1.3, s * 2, s * 1.6);
    c.strokeStyle = "#6b3a0f"; c.lineWidth = s * .035; for (let i = -9; i < 10; i++) { c.beginPath(); c.moveTo(x + i * s * .17 - s, y - s * 1.3); c.quadraticCurveTo(x + i * s * .17, y - s * .6, x + i * s * .17 + s, y + s * .2); c.moveTo(x + i * s * .17 + s, y - s * 1.3); c.quadraticCurveTo(x + i * s * .17, y - s * .6, x + i * s * .17 - s, y + s * .2); c.stroke(); }
    c.restore();
  };
  const mango = (c, x, y, s, rot, a, b) => {
    c.save(); c.translate(x, y); c.rotate(rot); const f = c.createRadialGradient(s * .1, -s * .25, s * .05, 0, 0, s * .8); f.addColorStop(0, a); f.addColorStop(1, b);
    c.fillStyle = f; c.beginPath(); c.moveTo(-s * .6, 0); c.bezierCurveTo(-s * .6, -s * .5, s * .3, -s * .62, s * .6, -s * .1); c.bezierCurveTo(s * .74, s * .24, s * .2, s * .5, -s * .2, s * .42); c.bezierCurveTo(-s * .48, s * .36, -s * .6, s * .2, -s * .6, 0); c.fill(); c.restore();
  };
  const kettle = (c, x, y, s) => {
    oval(c, x, y + s * .04, s * .8, s * .13, "#1a0a0499"); c.strokeStyle = "#211d1b"; c.lineWidth = s * .08; c.beginPath(); c.arc(x, y - s * .85, s * .44, Math.PI * 1.03, Math.PI * 1.97); c.stroke();
    c.fillStyle = "#1d1a18"; c.beginPath(); c.moveTo(x - s * .5, y - s * .55); c.quadraticCurveTo(x - s * .9, y - s * .62, x - s * 1.02, y - s * .98); c.lineTo(x - s * .88, y - s * 1); c.quadraticCurveTo(x - s * .7, y - s * .76, x - s * .35, y - s * .8); c.fill();
    const b = c.createLinearGradient(x - s * .7, 0, x + s * .7, 0); b.addColorStop(0, "#171412"); b.addColorStop(.62, "#5a4d45"); b.addColorStop(.74, "#a78c78"); b.addColorStop(.82, "#463c36"); b.addColorStop(1, "#120f0e");
    c.fillStyle = b; c.beginPath(); c.moveTo(x - s * .34, y - s * .95); c.bezierCurveTo(x - s * .85, y - s * .8, x - s * .8, y, x - s * .5, y); c.lineTo(x + s * .5, y); c.bezierCurveTo(x + s * .8, y, x + s * .85, y - s * .8, x + s * .34, y - s * .95); c.fill();
    oval(c, x, y - s * .95, s * .36, s * .09, "#6a5a50"); oval(c, x, y - s * 1.04, s * .08, s * .07, "#2a2522");
  };

  /* ---------- The wall, the roof and the table. Painted once per size ---------- */
  let W = 0, H = 0, w = 0, h = 0, D = 1, cx = 0, y0 = 0, r = 100;
  function paintWall() {
    const a = stage.getBoundingClientRect(), b = slot.getBoundingClientRect(), c = wall.getContext("2d");
    D = Math.min(devicePixelRatio || 1, 2); W = a.width; H = a.height; w = b.width; h = b.height; seed = 11;
    wall.width = W * D; wall.height = H * D; pot.width = w * D; pot.height = h * D; c.scale(D, D);
    const small = W < 760, px = b.left - a.left + w / 2, sy = b.top - a.top;
    r = Math.min(w * .3, h * (small ? .27 : .25)); cx = w / 2; y0 = h * (small ? .42 : .45);
    const ty = sy + y0 + r * 1.55;
    stage.style.setProperty("--gx", px + "px"); stage.style.setProperty("--gy", sy + y0 + r + "px");

    /* mud */
    const m = c.createLinearGradient(0, 0, 0, ty); m.addColorStop(0, "#6b361d"); m.addColorStop(.5, "#96532d"); m.addColorStop(1, "#6f371c"); c.fillStyle = m; c.fillRect(0, 0, W, H);
    for (let i = 0; i < W * ty / 5200; i++) { c.globalAlpha = R(.04, .12); oval(c, R(0, W), R(0, ty), R(40, 190), R(10, 46), pick(["#c98550", "#3f1b0b", "#b06a3c"]), R(-.25, .25)); }
    for (let i = 0; i < W * ty / 330; i++) { c.globalAlpha = R(.12, .42); oval(c, R(0, W), R(0, ty), R(.6, 2.4), R(.6, 1.8), pick(["#d79a67", "#3a180a", "#2a1006"])); }
    c.lineCap = "round";
    for (let i = 0; i < W * ty / 2300; i++) { const x = R(0, W), y = R(0, ty), t = R(0, TAU), l = R(8, 26); c.globalAlpha = R(.2, .55); c.strokeStyle = pick(["#dcae74", "#e8c591", "#4d2411"]); c.lineWidth = R(.8, 1.9); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(t) * l * .5 + R(-4, 4), y + Math.sin(t) * l * .5 + R(-4, 4), x + Math.cos(t) * l, y + Math.sin(t) * l); c.stroke(); }
    c.strokeStyle = "#2b1107"; for (let i = 0; i < 9; i++) { let x = R(0, W), y = R(ty * .2, ty); c.globalAlpha = .55; c.lineWidth = R(1, 2.2); c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 9; k++) c.lineTo(x += R(-16, 20), y += R(-3, 17)); c.stroke(); }
    c.globalAlpha = 1;

    /* notes that guests left, pinned near the fire */
    const note = (x, y, s, t, ink) => { c.save(); c.translate(x, y); c.rotate(t); c.fillStyle = "#1c090366"; c.fillRect(-s * .5 + 4, -s * .62 + 6, s, s * 1.26); c.fillStyle = pick(["#efe6cf", "#e7dcc2", "#f3ecd9"]); c.fillRect(-s * .5, -s * .62, s, s * 1.26); c.strokeStyle = ink; c.lineWidth = Math.max(1, s * .016); for (let k = 0; k < 7; k++) { const yy = -s * .4 + k * s * .14, e = k === 6 ? .1 : R(.24, .4); c.beginPath(); c.moveTo(-s * .4, yy); for (let q = -s * .4; q < s * e; q += s * .035) c.lineTo(q, yy + R(-s * .028, s * .028)); c.stroke(); } c.fillStyle = "#c9302b"; c.beginPath(); c.arc(0, -s * .55, s * .035, 0, TAU); c.fill(); c.restore(); };
    if (!small) { if (W >= 1100) note(px - r * 2.05, sy + y0 - r * .1, r * .62, -.09, "#2b3f78"); note(px + r * 1.95, sy + y0 - r * .42, r * .7, .07, "#7a2424"); note(px + r * 2.62, sy + y0 + r * .3, r * .56, -.05, "#26392c"); }
    else { note(px - r * 1.86, sy + y0 + r * .1, r * .56, -.09, "#2b3f78"); note(px + r * 1.86, sy + y0 - r * .02, r * .6, .08, "#7a2424"); }

    /* bulbs on a wire: the place hangs green, red and pink ones */
    const wire = x => (small ? 26 : 56) + Math.sin(x / W * Math.PI * (small ? 2 : 4)) ** 2 * (small ? 20 : 34);
    c.strokeStyle = "#140a06"; c.lineWidth = 2; c.beginPath(); for (let x = 0; x <= W; x += 8) c.lineTo(x, wire(x)); c.stroke();
    const step = small ? 62 : 104; for (let x = step * .55, i = 0; x < W; x += step, i++) {
      const col = ["#2bff8f", "#ff3d3d", "#ffd27a", "#ff4fb4"][i % 4], y = wire(x) + 9;
      c.globalCompositeOperation = "lighter"; const q = c.createRadialGradient(x, y, 0, x, y, small ? 60 : 105); q.addColorStop(0, col + "8c"); q.addColorStop(.25, col + "33"); q.addColorStop(1, col + "00"); c.fillStyle = q; c.fillRect(x - 110, y - 110, 220, 220); c.globalCompositeOperation = "source-over";
      c.fillStyle = "#140a06"; c.fillRect(x - 3.5, y - 10, 7, 8); oval(c, x, y + 4, 6.5, 8.5, col); oval(c, x - 1.6, y + 1.5, 2, 3, "#fff");
    }

    /* cadjan: dried palm leaf hanging off the roof edge */
    for (let k = 0; k < 3; k++) for (let x = -20; x < W + 20; x += R(4, 10)) {
      const l = R(.45, 1) * (small ? 44 : 84) * (1.08 - k * .25), s = R(-14, 14), t = R(3, 7); c.fillStyle = [["#3c2413", "#4b2f18"], ["#7c5830", "#8f6a3c", "#6a4824"], ["#b98f58", "#d0a86e", "#a27843"]][k][R(0, k ? 3 : 2) | 0];
      c.beginPath(); c.moveTo(x - t, -4); c.quadraticCurveTo(x - t * .4 + s * .4, l * .6, x + s, l); c.quadraticCurveTo(x + t + s * .3, l * .5, x + t, -4); c.fill();
    }

    /* table */
    const tb = c.createLinearGradient(0, ty, 0, H); tb.addColorStop(0, "#6a3c1f"); tb.addColorStop(.14, "#54301a"); tb.addColorStop(1, "#24110a"); c.fillStyle = "#1d0b0480"; c.fillRect(0, ty - 12, W, 14); c.fillStyle = tb; c.fillRect(0, ty, W, H - ty);
    for (let y = ty, n = 0; y < H; n++) { const hgt = 26 + n * 13; for (let i = 0; i < W / 26; i++) { const x = R(-60, W), l = R(60, 340), yy = y + R(4, hgt - 3); c.globalAlpha = R(.12, .4); c.strokeStyle = pick(["#9a6236", "#1c0c05", "#1c0c05"]); c.lineWidth = R(.7, 2); c.beginPath(); c.moveTo(x, yy); c.quadraticCurveTo(x + l / 2, yy + R(-3, 3), x + l, yy); c.stroke(); } c.globalAlpha = .85; c.fillStyle = "#150804"; c.fillRect(0, y + hgt - 2, W, 3); c.globalAlpha = .28; c.fillStyle = "#d99b62"; c.fillRect(0, y + hgt + 1, W, 1.4); y += hgt; }
    c.globalAlpha = 1;

    /* things standing on the table */
    const f = ty + (small ? 10 : 20);
    if (small) { pineapple(c, px + r * 1.88, f + 4, r * .52); mango(c, px + r * 1.42, f + 2, r * .3, .2, "#ffcf5a", "#d9791c"); kettle(c, px - r * 1.8, f + 2, r * .5); }
    else {
      lidded(c, px - r * 2.62, f - r * .72, r * .58); kettle(c, px - r * 1.72, f + 14, r * .5);
      lidded(c, px + r * 3.36, f - r * .84, r * .7); pineapple(c, px + r * 2.02, f + 2, r * .66); pineapple(c, px + r * 2.62, f + 16, r * .6);
      mango(c, px + r * 1.62, f + 6, r * .34, .2, "#ffd35c", "#d47318"); mango(c, px + r * 1.9, f + 22, r * .32, -.3, "#f3d25b", "#8e9a2c"); mango(c, px + r * 2.3, f + 34, r * .34, .1, "#ffca50", "#cf6a18");
    }
    /* corners fall into the dark */
    const v = c.createRadialGradient(px, sy + y0 + r, r * 1.4, px, sy + y0 + r, Math.max(W, H) * .86); v.addColorStop(0, "#12060200"); v.addColorStop(.55, "#1206024d"); v.addColorStop(1, "#120602c7"); c.fillStyle = v; c.fillRect(0, 0, W, H);
  }

  /* ---------- The curry: a small disc of colour that really swirls ---------- */
  const N = 104; let C = new Float32Array(N * N * 3), C2 = new Float32Array(N * N * 3);
  const tex = document.createElement("canvas"); tex.width = tex.height = N; const tg = tex.getContext("2d"), img = tg.createImageData(N, N);
  let spin = 0, heat = 0, stirred = 0, time = 0, spoon = 1.1;
  const fill = (R0, G0, B0) => { for (let i = 0; i < N * N; i++) { C[i * 3] = R0; C[i * 3 + 1] = G0; C[i * 3 + 2] = B0; } };
  const dab = (u, v, rad, col, al) => {
    const x0 = (u + 1) / 2 * N, y1 = (v + 1) / 2 * N, q = rad * N / 2;
    for (let y = Math.max(0, y1 - q | 0); y < Math.min(N, y1 + q); y++) for (let x = Math.max(0, x0 - q | 0); x < Math.min(N, x0 + q); x++) { const d = Math.hypot(x - x0, y - y1) / q; if (d < 1) { const k = al * Math.min(1, (1 - d) * 2.2), i = (y * N + x) * 3; for (let j = 0; j < 3; j++) C[i + j] += (col[j] - C[i + j]) * k; } }
  };
  function flow(dt) {
    const a = spin * dt, wob = heat * dt * .05;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const u = (x + .5) / N * 2 - 1, v = (y + .5) / N * 2 - 1, q = Math.sqrt(u * u + v * v); if (q > 1.03) continue;
      const t = a * (1.3 - q), k = Math.cos(t), s = Math.sin(t);
      const su = u * k + v * s + wob * Math.sin(v * 9 + time * 2.3), sv = -u * s + v * k + wob * Math.sin(u * 8 - time * 1.9);
      const fx = clamp((su + 1) / 2 * N - .5, 0, N - 1.001), fy = clamp((sv + 1) / 2 * N - .5, 0, N - 1.001), ix = fx | 0, iy = fy | 0, p = fx - ix, o = fy - iy, i = (iy * N + ix) * 3, d = (y * N + x) * 3;
      for (let j = 0; j < 3; j++) C2[d + j] = (C[i + j] * (1 - p) + C[i + 3 + j] * p) * (1 - o) + (C[i + N * 3 + j] * (1 - p) + C[i + N * 3 + 3 + j] * p) * o;
    }
    [C, C2] = [C2, C];
  }
  /* stirring turns spice and coconut milk into one golden gravy */
  const golden = k => { if (inPot.has("milk") && inPot.has("spice")) for (let i = 0; i < N * N * 3; i += 3) { C[i] += (203 - C[i]) * k; C[i + 1] += (118 - C[i + 1]) * k; C[i + 2] += (40 - C[i + 2]) * k; } };
  const show = () => { for (let i = 0; i < N * N; i++) { img.data[i * 4] = C[i * 3]; img.data[i * 4 + 1] = C[i * 3 + 1]; img.data[i * 4 + 2] = C[i * 3 + 2]; img.data[i * 4 + 3] = 255; } tg.putImageData(img, 0, 0); };
  fill(34, 15, 9);

  /* ---------- Pieces that float in it ---------- */
  let bits = [];
  const draw = {
    onion(s, b) { g.strokeStyle = b.c; g.lineWidth = s * .1; g.beginPath(); g.arc(0, 0, s * .34, .3, 2.6); g.stroke(); },
    leaf(s, b) { g.fillStyle = b.c; g.beginPath(); g.moveTo(-s * .5, 0); g.quadraticCurveTo(0, -s * .28, s * .5, 0); g.quadraticCurveTo(0, s * .28, -s * .5, 0); g.fill(); g.strokeStyle = "#8fbf6a"; g.lineWidth = 1; g.beginPath(); g.moveTo(-s * .4, 0); g.lineTo(s * .4, 0); g.stroke(); },
    spice(s, b) { g.fillStyle = b.c; g.beginPath(); g.arc(0, 0, s * .09, 0, TAU); g.fill(); },
    chicken(s, b) { g.fillStyle = "#7a3a17"; g.beginPath(); g.ellipse(s * .03, s * .07, s * .52, s * .4, 0, 0, TAU); g.fill(); g.fillStyle = b.c; g.beginPath(); g.moveTo(-s * .5, 0); g.bezierCurveTo(-s * .5, -s * .46, 0, -s * .4, s * .2, -s * .34); g.bezierCurveTo(s * .6, -s * .24, s * .56, s * .26, s * .1, s * .3); g.bezierCurveTo(-s * .2, s * .4, -s * .5, s * .3, -s * .5, 0); g.fill(); g.fillStyle = "#ffe3b855"; g.beginPath(); g.ellipse(-s * .08, -s * .14, s * .24, s * .1, -.2, 0, TAU); g.fill(); },
    mushroom(s, b) { g.fillStyle = b.c; g.strokeStyle = "#6b4426"; g.lineWidth = s * .06; g.beginPath(); g.moveTo(-s * .46, 0); g.bezierCurveTo(-s * .46, -s * .54, s * .46, -s * .54, s * .46, 0); g.quadraticCurveTo(s * .2, s * .08, s * .13, s * .05); g.lineTo(s * .15, s * .42); g.lineTo(-s * .15, s * .42); g.lineTo(-s * .13, s * .05); g.quadraticCurveTo(-s * .2, s * .08, -s * .46, 0); g.fill(); g.stroke(); },
    milk(s, b) { g.fillStyle = b.c; g.beginPath(); g.ellipse(0, 0, s * .16, s * .34, 0, 0, TAU); g.fill(); }
  };
  const throwIn = (type, n, size, cols, side = 0) => { for (let i = 0; i < n; i++) bits.push({ type, c: pick(cols), q: Math.sqrt(R(.02, .8)), a: R(0, TAU), rot: R(0, TAU), s: size * R(.8, 1.2), t: calm ? 1 : -i * (type === "milk" ? .02 : .035), x: side + R(-.25, .25), gone: type === "spice" || type === "milk" }); };

  const FOOD = {
    onion: { n: "Onions", say: "Onions first. Let them go gold in the oil.", go() { for (let i = 0; i < 9; i++) dab(R(-.7, .7), R(-.7, .7), .7, [176, 112, 34], .5); throwIn("onion", 26, .3, ["#f3d9b8", "#eec39a", "#f0cfd0"]); } },
    leaf: { n: "Curry leaves", say: "Curry leaves. They crackle when the oil is hot.", go() { throwIn("leaf", 15, .36, ["#2f6a2c", "#3f8136", "#24551f"]); } },
    spice: { n: "Spices", say: "Roasted spices. The whole pot goes dark.", go() { throwIn("spice", 70, .4, ["#a33c12", "#c9861f", "#7c2b0f"]); later(.5, () => { for (let i = 0; i < 30; i++) dab(R(-.85, .85), R(-.85, .85), .5, pick([[142, 52, 16], [120, 38, 12], [176, 96, 22]]), .55); }); } },
    chicken: { n: "Chicken", say: "Chicken. Turn it until every side has colour.", go() { throwIn("chicken", 7, .4, ["#cf8a48", "#c27a3a", "#d99a5a"]); } },
    mushroom: { n: "Mushrooms", say: "Mushrooms. The one to pick if you eat only vegetables.", go() { throwIn("mushroom", 11, .37, ["#d9bd92", "#c9a878", "#e2cba4"]); } },
    milk: { n: "Coconut milk", say: "Coconut milk. In the class you make your own.", go() { throwIn("milk", 34, .5, ["#fffaf0"], .1); later(.35, () => { dab(.3, .12, .5, [255, 247, 228], 1); dab(-.22, .44, .3, [255, 247, 228], .95); dab(.05, -.46, .26, [255, 247, 228], .9); }); } }
  };
  let inPot = new Set(), timers = [], done = false;
  const later = (s, f) => calm ? f() : timers.push({ t: s, f });

  /* ---------- Bowls ---------- */
  const heap = {
    onion: `<path d="M32 40c2-12 14-19 28-19s26 7 28 19z" fill="#f1d3b4"/><g fill="none" stroke="#d694a0" stroke-width="3"><path d="M40 37c1-7 9-11 15-10M58 36c1-8 9-10 17-6M48 30c6-6 14-7 20-4M66 38c4-6 10-7 15-3"/></g>`,
    leaf: `<g fill="#3f8136"><path d="M34 40c4-16 14-22 24-24-2 12-9 21-24 24z"/><path d="M50 40c0-18 8-26 20-30 1 14-4 26-20 30z" fill="#2f6a2c"/><path d="M66 40c4-12 12-18 24-18-3 11-11 18-24 18z" fill="#4f9643"/></g><g stroke="#a9d183" stroke-width="1.500" fill="none"><path d="M36 39l19-20M52 38l16-25M68 39l19-15"/></g>`,
    spice: `<path d="M30 41c8-6 18-21 30-21s22 15 30 21z" fill="#a33c12"/><path d="M42 41c5-6 9-13 18-15 6 6 5 12 7 15z" fill="#d08a1e"/><path d="M66 41c2-5 4-9 9-10 6 3 10 7 14 10z" fill="#6f240c"/>`,
    chicken: `<path d="M34 40c-1-12 12-17 20-12 6-8 20-8 24 1 9 0 11 6 9 11z" fill="#eab58c"/><path d="M42 33c5-4 10-3 13 0M60 28c5-3 10-2 13 2M72 36c4-3 8-3 11-1" fill="none" stroke="#fbe0c4" stroke-width="3" stroke-linecap="round"/>`,
    mushroom: `<g fill="#eadabf" stroke="#8a6440" stroke-width="2"><path d="M34 34c0-15 23-15 23 0-4 2-6 1-8 1l1 6h-9l1-6c-3 0-5 1-8-1z"/><path d="M60 31c0-17 27-17 27 0-5 2-7 1-9 1l1 9H68l1-9c-3 0-5 1-9-1z"/></g>`,
    milk: `<ellipse cx="60" cy="38" rx="27" ry="6" fill="#fffaf0"/><path d="M42 38c6 3 15 2 19-1" stroke="#e8dcc4" stroke-width="2" fill="none"/>`
  };
  $("bowls").innerHTML = Object.entries(FOOD).map(([k, f]) => `<button type="button" class="bowl" data-k="${k}"><svg viewBox="0 0 120 84" aria-hidden="true"><ellipse cx="60" cy="77" rx="40" ry="6" fill="#0c0402" opacity=".55"/><ellipse cx="60" cy="39" rx="42" ry="11" fill="#5a2411"/><g class="in">${heap[k]}</g><path d="M18 39c0 24 18 38 42 38s42-14 42-38c0 6-19 11-42 11S18 45 18 39z" fill="#b95c32"/><path d="M62 50c22 0 40-5 40-11 0 24-18 38-42 38 20-4 26-16 26-29z" fill="#82381b"/><path d="M18 39c0 6 19 11 42 11s42-5 42-11" fill="none" stroke="#e79a66" stroke-width="2.500"/></svg>${f.n}</button>`).join("");
  $("bowls").onclick = e => { const b = e.target.closest(".bowl"); if (b && !b.disabled) add(b.dataset.k); };
  const say = t => { $("saytext").textContent = t; };
  function add(k) {
    inPot.add(k); const f = FOOD[k]; f.go(); heat = Math.min(1, inPot.size * .22); spin = Math.max(spin, .5);
    document.querySelector(`[data-k="${k}"]`).disabled = true;
    const main = inPot.has("chicken") || inPot.has("mushroom"), rest = inPot.has("onion") && inPot.has("leaf") && inPot.has("spice") && inPot.has("milk");
    if (main && rest) { stirred = 0; done = false; say("Now stir. Drag around the pot."); $("stir").hidden = false; pot.classList.add("stirring"); }
    else say(f.say);
    if (calm) { spin = 3; for (let i = 0; i < 40; i++) flow(.03); spin = 0; frame(0); }
  }
  function finish() {
    done = true; const c = inPot.has("chicken"), m = inPot.has("mushroom");
    say(`${c && m ? "Two curries in one" : c ? "Chicken curry" : "Mushroom curry"}. Anyone can cook.`);
    $("stir").hidden = true; $("real").hidden = false; $("again").hidden = false;
  }
  const push = by => { spin = clamp(spin + by, -9, 9); if (!$("stir").hidden) { stirred += Math.abs(by); if (stirred > 13 && !done) finish(); } };
  $("stir").onclick = () => { push(4.6); if (calm) { for (let i = 0; i < 60; i++) { flow(.03); golden(.03); } spin = 0; frame(0); } };
  $("again").onclick = () => {
    inPot = new Set(); bits = []; timers = []; done = false; spin = heat = 0; fill(34, 15, 9); document.querySelectorAll(".bowl").forEach(b => b.disabled = false);
    ["real", "again", "stir"].forEach(i => $(i).hidden = true); pot.classList.remove("stirring"); say("An empty pot again. Tap a bowl."); if (calm) frame(0);
    document.querySelector(".bowl").focus({ preventScroll: true });
  };
  let last = null; const ang = e => { const b = pot.getBoundingClientRect(); return Math.atan2((e.clientY - b.top - y0 - r * .1) / .36, e.clientX - b.left - cx); };
  pot.onpointerdown = e => { last = ang(e); pot.setPointerCapture(e.pointerId); };
  pot.onpointermove = e => { if (last === null) return; const a = ang(e); let d = a - last; d = Math.atan2(Math.sin(d), Math.cos(d)); last = a; spoon = a; push(d * 1.1); };
  pot.onpointerup = pot.onpointercancel = () => { last = null; };

  /* ---------- Fire, pot, steam ---------- */
  const puff = document.createElement("canvas"); puff.width = puff.height = 64; { const p = puff.getContext("2d"), q = p.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, "#fff4e055"); q.addColorStop(1, "#fff4e000"); p.fillStyle = q; p.fillRect(0, 0, 64, 64); }
  let steam = [], embers = [];
  const tongue = (x, y, wd, ht, k) => { const s = Math.sin(time * 6.3 + k * 2.1) * wd * .34 + Math.sin(time * 10.7 + k) * wd * .14; g.beginPath(); g.moveTo(x - wd / 2, y); g.bezierCurveTo(x - wd * .72, y - ht * .42, x - wd * .1 + s * .4, y - ht * .55, x + s, y - ht); g.bezierCurveTo(x + wd * .22 + s * .4, y - ht * .5, x + wd * .74, y - ht * .4, x + wd / 2, y); g.closePath(); g.fill(); };
  const fire = (n, spread, ht, by) => [["#e8491099", 1], ["#ff9d1fcc", .74], ["#ffe48ae6", .44]].forEach(([c, k], z) => { g.fillStyle = c; for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) * 2 - 1 : 0; tongue(cx + u * spread, by, r * .34 * k + r * .07, ht * k * (1 - u * u * .42) * (.8 + .22 * Math.sin(time * 5.1 + i * 1.7 + z) + .12 * Math.sin(time * 8.9 + i * 3)), i + z * .3); } });

  function frame(dt) {
    time += dt; g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, w, h);
    const base = y0 + r * 1.78, rx = r * .8, ry = r * .265, sy = y0 + r * .1;
    /* hearth and wood */
    oval(g, cx, base + r * .04, r * 1.75, r * .22, "#0e0502b0"); oval(g, cx, base - r * .02, r * 1.02, r * .15, "#2a0e05");
    for (const [a, b, c2, d, t] of [[-1.62, .06, -.1, -.1, .15], [1.66, .1, .12, -.08, .16], [.72, .3, .1, -.06, .15]]) {
      const x1 = cx + a * r, y1 = base + b * r, x2 = cx + c2 * r, y2 = base + d * r; g.lineCap = "round"; g.lineWidth = r * t; g.strokeStyle = "#35190c"; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.lineWidth = r * t * .4; g.strokeStyle = "#7d4a28"; g.beginPath(); g.moveTo(x1, y1 - r * .035); g.lineTo(x1 + (x2 - x1) * .55, y1 + (y2 - y1) * .55 - r * .035); g.stroke(); oval(g, x1, y1, r * t * .46, r * t * .5, "#c08a56"); oval(g, x1, y1, r * t * .22, r * t * .25, "#8a5630");
    }
    g.globalCompositeOperation = "lighter"; const e = g.createRadialGradient(cx, base - r * .1, 0, cx, base - r * .1, r * 1.2); e.addColorStop(0, "#ff7a2399"); e.addColorStop(1, "#ff5a1000"); g.fillStyle = e; g.fillRect(cx - r * 1.4, base - r * 1.3, r * 2.8, r * 2.4); g.globalCompositeOperation = "source-over";
    fire(7, r * .78, r * (.86 + heat * .16), base + r * .02);
    for (const s of [-1, 1]) { const x = cx + s * r * 1.02, q = g.createLinearGradient(x - s * r * .36, 0, x + s * r * .4, 0); q.addColorStop(0, "#e98a4a"); q.addColorStop(.3, "#a35730"); q.addColorStop(1, "#4b2110"); g.fillStyle = q; g.beginPath(); g.moveTo(x - r * .4, base + r * .08); g.bezierCurveTo(x - r * .42, base - r * .4, x - r * .27, base - r * .74, x - s * r * .06, base - r * .76); g.bezierCurveTo(x + r * .27, base - r * .74, x + r * .44, base - r * .4, x + r * .42, base + r * .08); g.quadraticCurveTo(x, base + r * .16, x - r * .4, base + r * .08); g.fill(); }

    /* pot */
    clay(g, cx, y0, r, .56);
    g.save(); potShape(g, cx, y0, r); g.clip();
    const so = g.createLinearGradient(0, y0 + r * .35, 0, y0 + r * 1.2); so.addColorStop(0, "#12070300"); so.addColorStop(.62, "#120703b8"); so.addColorStop(1, "#1a0904"); g.fillStyle = so; g.fillRect(cx - r * 1.3, y0, r * 2.6, r * 1.3);
    g.globalCompositeOperation = "lighter"; const fl = g.createRadialGradient(cx, y0 + r * 1.42, r * .1, cx, y0 + r * 1.42, r * .85); fl.addColorStop(0, "#ff8a2ecc"); fl.addColorStop(1, "#ff5a1000"); g.fillStyle = fl; g.fillRect(cx - r * 1.3, y0, r * 2.6, r * 1.3); g.globalCompositeOperation = "source-over";
    g.strokeStyle = "#f2a06c66"; g.lineWidth = r * .02; for (const k of [.27, .31]) { g.beginPath(); g.ellipse(cx, y0 + r * (k - .24), r * 1.03, r * .3, 0, .25, Math.PI - .25); g.stroke(); }
    g.restore();
    oval(g, cx, y0, r * .97, r * .335, "#b75c33"); g.strokeStyle = "#efa170"; g.lineWidth = r * .028; g.beginPath(); g.ellipse(cx, y0 - r * .006, r * .955, r * .326, 0, 0, TAU); g.stroke();
    oval(g, cx, y0 + r * .012, r * .855, r * .28, "#4a1c0c");

    /* curry */
    g.save(); g.beginPath(); g.ellipse(cx, y0 + r * .012, r * .855, r * .28, 0, 0, TAU); g.clip();
    show(); g.imageSmoothingEnabled = true; g.save(); g.beginPath(); g.ellipse(cx, sy, rx, ry, 0, 0, TAU); g.clip(); g.drawImage(tex, cx - rx, sy - ry, rx * 2, ry * 2);
    if (inPot.size) { const sh = g.createLinearGradient(cx - rx, sy - ry, cx + rx * .4, sy + ry); sh.addColorStop(0, "#fff0"); sh.addColorStop(.36, "#fff3d626"); sh.addColorStop(.5, "#fff0"); g.fillStyle = sh; g.fillRect(cx - rx, sy - ry, rx * 2, ry * 2); }
    if (heat) for (let i = 0; i < 16 * heat; i++) { const p = (time * (.7 + i % 5 * .13) + i * .37) % 1, a = i * 2.4 + Math.floor(time * (.7 + i % 5 * .13) + i * .37) * 1.9, q = .25 + i * .37 % .62, x = cx + Math.cos(a) * q * rx, y = sy + Math.sin(a) * q * ry, z = r * .055 * p; g.globalAlpha = 1 - p; g.strokeStyle = "#ffe2b0"; g.lineWidth = 1.3; g.beginPath(); g.ellipse(x, y, z * 1.25, z * .62, 0, 0, TAU); g.stroke(); } g.globalAlpha = 1;
    g.restore();
    const float = bits.filter(b => b.t >= 1 && !b.gone).sort((a, b) => Math.sin(a.a) * a.q - Math.sin(b.a) * b.q);
    for (const b of float) { g.save(); g.translate(cx + Math.cos(b.a) * b.q * rx * .92, sy + Math.sin(b.a) * b.q * ry * .88 + Math.sin(time * 3 + b.rot * 5) * heat * r * .008); g.scale(1, .62); g.rotate(b.rot + b.a); draw[b.type](b.s * r, b); g.restore(); }
    if (inPot.has("spice") && float.length) { g.globalAlpha = .5; g.beginPath(); g.ellipse(cx, sy, rx, ry, 0, 0, TAU); g.clip(); g.drawImage(tex, cx - rx, sy - ry, rx * 2, ry * 2); g.globalAlpha = 1; }
    g.restore();

    /* coconut-shell spoon */
    if (inPot.size) { const x = cx + Math.cos(spoon) * rx * .5, y = sy + Math.sin(spoon) * ry * .5, x2 = x + r * 1.02, y2 = y - r * 1.06; oval(g, x, y, r * .17, r * .085, "#2c1209"); g.lineCap = "round"; g.lineWidth = r * .075; g.strokeStyle = "#5f361c"; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); g.lineWidth = r * .025; g.strokeStyle = "#c98f57"; g.beginPath(); g.moveTo(x + r * .05, y - r * .08); g.lineTo(x2, y2 - r * .015); g.stroke(); }
    /* front lip */
    g.strokeStyle = "#cf7340"; g.lineWidth = r * .085; g.beginPath(); g.ellipse(cx, y0 + r * .004, r * .912, r * .306, 0, .06, Math.PI - .06); g.stroke(); g.strokeStyle = "#f7b585"; g.lineWidth = r * .02; g.beginPath(); g.ellipse(cx, y0 - r * .022, r * .925, r * .308, 0, .5, Math.PI - .8); g.stroke();
    /* flames licking the front */
    g.save(); g.globalAlpha = .8; fire(4, r * .62, r * .42, base + r * .1); g.restore();

    /* falling food */
    for (const b of bits) { if (b.t >= 1 || b.t < 0) continue; const k = b.t, ex = cx + Math.cos(b.a) * b.q * rx * .8, ey = sy + Math.sin(b.a) * b.q * ry * .8, x = (cx + b.x * r) + (ex - cx - b.x * r) * k, y = y0 - r * 1.15 + (ey - y0 + r * 1.15) * k * k; g.save(); g.translate(x, y); g.rotate(b.type === "milk" ? 0 : b.rot + k * 5); draw[b.type](b.s * r, b); g.restore(); }
    /* steam and embers */
    for (const p of steam) { const k = p.t / p.l; g.globalAlpha = Math.sin(Math.min(1, k) * Math.PI) * (.35 + heat * .65); const z = r * (.35 + k * .9); g.drawImage(puff, cx + p.x * r + Math.sin(p.t * 1.6 + p.x * 9) * r * .12 - z / 2, sy - k * r * 1.35 - z / 2, z, z); } g.globalAlpha = 1;
    for (const p of embers) { const k = p.t / p.l; g.globalAlpha = 1 - k; oval(g, cx + p.x * r + Math.sin(p.t * 5 + p.x * 20) * r * .07, base - k * r * 2.5, r * .013, r * .013, "#ffc04d"); } g.globalAlpha = 1;
  }

  function tick(dt) {
    for (const t of timers) if ((t.t -= dt) <= 0 && t.f) { t.f(); t.f = null; } timers = timers.filter(t => t.f);
    for (const b of bits) { if (b.t < 1) b.t += dt * 2.1; else { b.a += spin * dt * (1.3 - b.q); } } bits = bits.filter(b => !(b.gone && b.t >= 1));
    if (inPot.size) { flow(dt); golden(dt * Math.abs(spin) * .16); if (last === null) spoon += spin * dt * .7; }
    const rest = done || inPot.size && !$("stir").hidden ? .32 : inPot.size ? .22 : 0; spin += (rest - spin) * Math.min(1, dt * .9);
    if (heat && Math.random() < dt * 9 * heat) steam.push({ x: Math.random() * 1.1 - .55, t: 0, l: 1.8 + Math.random() * 1.3 }); steam.forEach(p => p.t += dt); steam = steam.filter(p => p.t < p.l);
    if (Math.random() < dt * 5) embers.push({ x: (Math.random() * 2 - 1) * 1.05, t: 0, l: 1.3 + Math.random() * 1.4 }); embers.forEach(p => p.t += dt); embers = embers.filter(p => p.t < p.l);
  }

  let prev = 0, seen = true, run = 0;
  const loop = t => { const dt = clamp((t - prev) / 1000, 0, .05); prev = t; tick(dt); frame(dt); run = seen ? requestAnimationFrame(loop) : 0; };
  const size = () => { paintWall(); frame(0); };
  let lastW = 0; const onSize = () => { const s = stage.clientWidth + "x" + stage.clientHeight; if (s !== lastW) { lastW = s; size(); } };
  new ResizeObserver(onSize).observe(stage); onSize();
  if (!calm) new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen && !run) { prev = performance.now(); run = requestAnimationFrame(loop); } }).observe(stage);
})();
