// As if there were black water under the page, with a skin of ice over it.
// Most of the time the only sign of a current is a change in the depth of
// the blue. When the reader is still, a fault can open in the ice. For an
// instant there is something on the other side that can see through it.
(() => {
  const sky = document.getElementById("lurk");
  const pen = sky?.getContext("2d");
  if (!pen) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Seconds of visible page time. A long crossing, a slow opening,
  // one quick look toward the page. Movement makes the pupil shrink.
  const first = 7.6, quiet = 2.4, wait = 30, vary = 26;
  const lead = .8, part = .63, gaze = .4, shut = .39, settle = .82;
  const glance = .13, flinch = .16, speed = .12;
  let linger = 8.5, scatter = 1.1; // linger is drawn afresh for each visit
  const closeAt = lead + part + gaze, end = closeAt + shut + settle;

  // Opacities. Keep even the brightest chip below the small print.
  const dark = .32, blue = .036, rim = .07, iris = .14, glint = .17, limit = .13;
  const fleck = .16;

  function ease(t) {
    t = Math.max(0, Math.min(1, t));
    return t * t * (3 - 2 * t);
  }

  // A small, repeating relief. Read it at several scales, using the broad
  // folds to bend the fine ones, so the water never slides by as a flat tile.
  const grain = new Float32Array(256 * 256);
  for (let i = 0; i < grain.length; i++) grain[i] = Math.random() * 2 - 1;
  function noise(x, y) {
    const a = Math.floor(x), b = Math.floor(y);
    let u = x - a, v = y - b;
    u *= (3 - 2 * u); v *= (3 - 2 * v);
    const l = a & 255, r = (a + 1) & 255, top = (b & 255) << 8, low = ((b + 1) & 255) << 8;
    const p = grain[top + l], q = grain[low + l];
    return (p + u * (grain[top + r] - p)) * (1 - v) + (q + u * (grain[low + r] - q)) * v;
  }

  // Keep the soft water coarse. Only the small opening needs fine detail,
  // and only while open. Both patches fade to clear at their edges.
  function patch(w, h) {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const brush = c.getContext("2d");
    return { canvas: c, brush: brush, image: brush.createImageData(w, h) };
  }
  function paint(p, span) {
    p.brush.putImageData(p.image, 0, 0);
    const height = span * p.image.height / p.image.width;
    pen.drawImage(p.canvas, -span / 2, -height / 2, span, height);
  }

  let W, H, scale, water, crack;
  let even = false;
  function size() {
    // Resizing or returning to the tab can put the mark elsewhere.
    mouseX = markY = -1;
    if (reduce.matches || document.hidden) return;
    W = Math.max(1, window.innerWidth); H = Math.max(1, window.innerHeight);
    const density = Math.min(1.5, window.devicePixelRatio || 1);
    sky.width = Math.round(W * density); sky.height = Math.round(H * density);
    sky.style.width = `${W}px`; sky.style.height = `${H}px`;
    pen.setTransform(density, 0, 0, density, 0, 0);
    scale = Math.min(220, W * .24, H * .21);
    const n = Math.min(192, Math.ceil(scale * density));
    if (!water || n !== water.image.width) {
      water = patch(n, Math.ceil(n / 2));
      even = false;
      crack = patch(n * 3, n);
    }
  }

  // Use a deep blue so even a few steps above black leave room for the
  // grain. As the ice parts, take the light away from the centre.
  function current(t, lift) {
    // The water moves so slowly that every other frame is enough for it.
    even = !even;
    if (even || lift > 0) flow(t, lift);
    paint(water, scale * 7);
  }
  function flow(t, lift) {
    const w = water.image.width, h = water.image.height, data = water.image.data;
    for (let j = 0, k = 0; j < h; j++) {
      const y = (j + .5) * 2 / h - 1;
      for (let i = 0; i < w; i++) {
        const x = (i + .5) * 2 / w - 1;
        const edge = Math.max(0, 1 - x * x - y * y);
        const bend = noise(2 * x - t, 2 * y + t * .4);
        const v = y + .24 * bend * (1 - .7 * lift);
        const fold = noise(x * 4 + t, v * 6 - t);
        const fine = noise(x * 11 - t, v * 18 + fold * 2);
        const crest = v + fold * .09 + fine * .025;
        let light = 1 / (1 + 85 * crest * crest) + .36 * fold + .13 * fine - .58;
        light -= lift / (1 + 80 * x * x + 56 * y * y);
        const a = edge * edge * (1 + lift);
        data[k++] = light > 0 ? 48 : 0;
        data[k++] = light > 0 ? 90 : 0;
        data[k++] = light > 0 ? 138 : 2;
        data[k++] = 255 * a * (light > 0 ? light * blue : -light * dark);
      }
    }
  }

  // The two lips have the same fracture. Refraction jumps at each shelf
  // in the ice, cutting little steps out of whatever is below.
  function opening(age, gap, recoil) {
    const w = crack.image.width, h = crack.image.height, data = crack.image.data;
    const focus = ease((age - lead - part * .75) / glance);
    const centre = .11 - .17 * focus;
    // Only once it has found the page does the pupil begin to widen.
    const pupil = .19 + .018 * ease((age - lead - part) / gaze) - .075 * recoil;
    for (let j = 0, k = 0; j < h; j++) {
      const y = (j + .5) / h - .5;
      const shift = .044 * noise(Math.floor(y * 36), seen) + .014 * noise(Math.floor(y * 126), 9);
      for (let i = 0; i < w; i++) {
        const x = (i + .5) / h - 1.5;
        const rock = noise(x * 6 + seen, y * 9) + .32 * noise(x * 28, y * 36);
        const cut = y + .05 * x * x + .036 * rock;
        const d = gap * (.22 - .17 * x * x + .027 * rock) - Math.abs(cut);
        const fade = Math.max(0, 1 - x * x * .49);
        let light = rim * fade * (.65 + .35 * rock) / (1 + d * d * 7300);
        if (d > 0) {
          // A ring of splintered ice around a hole. Run the grain out
          // from its centre, leaving one small reflection on the lip.
          const dx = x - centre + shift, dy = y + .018;
          const r = Math.sqrt(dx * dx + dy * dy) + .0001;
          const fibre = noise(dx / r * 42, dy / r * 42 + r * 6);
          const ring = ease((r - pupil + .016 * fibre) * 60) * ease((.37 - r + .02 * rock) * 14);
          const frost = ring * (.62 + .32 * fibre + .15 * rock) + .2 * ease((r - .35) * 7) * fade;
          const chip = (dx + .135) * (dx + .135) + 3 * (dy + .09) * (dy + .09);
          light += ease(d * 25) * (iris * frost + glint / (1 + 1500 * chip));
        }
        data[k++] = 142; data[k++] = 201; data[k++] = 240;
        data[k++] = 255 * gap * Math.min(limit, light);
      }
    }
    paint(crack, scale * 3);
  }

  // A few grains of ice reach for the resting mouse, or for one rune
  // of the word for shelter. Take the bearings just once so the grains
  // can't follow the reader.
  let mouseX = -1, mouseY, markX, markY, _bearing;
  let called = -Infinity, fled = Infinity, prev = 0;
  const COUNT = 7;
  const spin = new Float32Array(COUNT), turn = new Float32Array(COUNT), reach = new Float32Array(COUNT);
  const pull = new Float32Array(COUNT), phase = new Float32Array(COUNT), dare = new Float32Array(COUNT);
  const dare2 = new Float32Array(COUNT), lunge = new Float32Array(COUNT), depth = new Float32Array(COUNT);
  const arrive = new Float32Array(COUNT), close = new Float32Array(COUNT), leave = new Float32Array(COUNT);
  let pace = new Float32Array(COUNT), _next = new Float32Array(COUNT), _bold0 = 1, trust = 8;
  const atX = new Float32Array(COUNT), atY = new Float32Array(COUNT), _fromX0 = new Float32Array(COUNT), _fromY0 = new Float32Array(COUNT);
  let caught = false, denX = 0, denY = 0;
  const fx = new Float32Array(COUNT), fy = new Float32Array(COUNT), fvx = new Float32Array(COUNT), fvy = new Float32Array(COUNT);
  const aimX = new Float32Array(COUNT), aimY = new Float32Array(COUNT), grip = new Float32Array(COUNT);
  const dash = new Float32Array(COUNT), react = new Float32Array(COUNT), span0 = new Float32Array(COUNT);
  function between(a, b) { return a + Math.random() * (b - a); }
  function chooseMark(x, y) {
    called = time; fled = Infinity; prev = time; caught = false;
    // A visit has no set length: the longer nothing stirs, the bolder they
    // grow, and only after a long while do they drift away of their own.
    linger = between(28, 75); trust = between(6, 14);
    for (let g = 0; g < COUNT; g++) {
      // Each grain keeps its own distance, pace and direction around the
      // mark, as if each were deciding for itself whether to come closer.
      spin[g] = Math.random() * Math.PI * 2;
      turn[g] = between(.12, .6) * (Math.random() < .35 ? -1 : 1);
      reach[g] = between(60, 120);
      pull[g] = 0;
      phase[g] = Math.random() * 6.3;
      pace[g] = between(.45, 1.7);
      // Every grain keeps its own hours: when it comes, how long it takes
      // to draw near, when it loses heart, and whether it dares at all.
      arrive[g] = g < 3 ? between(0, 2.5) : between(2, 14);
      close[g] = between(2.5, 7);
      leave[g] = between(1, 3.2);
      dare[g] = between(2, 9);
      dare2[g] = between(3, 12);
      lunge[g] = between(.45, 1.3);
      depth[g] = between(.35, .8);
    }
    if (mouseX >= 0) {
      markX = mouseX; markY = mouseY;
    } else {
      const word = document.querySelector("header .runes span");
      const letter = Math.floor(Math.random() * word.firstChild.length);
      const range = document.createRange();
      range.setStart(word.firstChild, letter);
      range.setEnd(word.firstChild, letter + 1);
      const box = range.getBoundingClientRect();
      const space = parseFloat(getComputedStyle(word).letterSpacing) || 0;
      markX = box.left + (box.width - space) / 2;
      markY = box.top + box.height / 2;
    }
    _bearing = Math.atan2(y - markY, x - markX);
  }

  // The grains circle the mark and want it, but dare not take it. Over a
  // few seconds the ring they keep tightens, each grain breathing in and
  // out on its own; now and then one darts close and thinks better of it.
  // When the reader stirs they scatter outward and are gone.
  // Spooked: choose a shelter somewhere in the dark, a new one every
  // time, and give each grain its own way of getting there.
  function spook() {
    caught = true;
    const ang = Math.random() * Math.PI * 2, far = between(200, 340);
    denX = Math.cos(ang) * far; denY = Math.sin(ang) * far;
    if (markX + denX < 20 || markX + denX > W - 20) denX = -denX;
    if (markY + denY < 20 || markY + denY > H - 20) denY = -denY;
    for (let k = 0; k < COUNT; k++) {
      fx[k] = atX[k]; fy[k] = atY[k]; fvx[k] = 0; fvy[k] = 0;
      aimX[k] = denX + between(-22, 22); aimY[k] = denY + between(-22, 22);
      span0[k] = Math.hypot(aimX[k] - fx[k], aimY[k] - fy[k]);
      dash[k] = between(360, 620); grip[k] = between(7, 12); react[k] = between(0, .18);
    }
  }
  function lure() {
    const age = time - called;
    if (age >= linger || markY < 0 || markY > H) return;
    const dt = Math.min(.05, Math.max(0, time - prev));
    prev = time;
    const gone = fled === Infinity ? 0 : ease((time - fled) / scatter);
    if (gone >= 1) return;
    pen.save();
    pen.translate(markX, markY);
    pen.fillStyle = "#8ec9f0";
    for (let g = 0; g < COUNT; g++) {
      const mine = age - arrive[g];
      if (mine <= 0 || (gone > 0 && arrive[g] >= fled - called)) continue;
      // How close this grain has let itself come, by its own clock, with a
      // slow wander so no two approaches trace the same curve.
      // Confidence grows with every quiet second and lets them come closer.
      const trustNow = 1 - Math.exp(-age / trust);
      let near = ease(mine / close[g]) * (.45 + .55 * trustNow) * ease((linger - age) / leave[g]);
      near = Math.max(0, Math.min(1, near + .18 * noise(g * 5.1, age * .35)));
      // Slower when close, as if holding still not to be seen.
      spin[g] += turn[g] * dt * (1 - .55 * near) * (.7 + .6 * noise(g * 3.7, age * .5));
      const ring = reach[g] * (1 - .74 * near);
      let want = ring + 10 * Math.sin(mine * pace[g] + phase[g]) * (.5 + .5 * noise(g, age));
      // A dare: a short lunge inward at its own moment, then back.
      // Like flies: now and then one darts in, now and then one starts
      // away for no reason, and the bolder they are, the more often they dare.
      const d1 = age - dare[g], d2 = age - dare2[g];
      if (d1 > 0 && d1 < lunge[g]) want -= (want - 10) * depth[g] * Math.sin(Math.PI * d1 / lunge[g]);
      else if (d1 >= lunge[g]) { dare[g] = age + between(1.2, 7) / (.5 + trustNow); lunge[g] = between(.35, 1.2); depth[g] = between(.3, .85); }
      if (d2 > 0 && d2 < .7) want += 26 * Math.sin(Math.PI * d2 / .7);
      else if (d2 >= .7) dare2[g] = age + between(4, 16);
      pull[g] += ((want - ring) - pull[g]) * Math.min(1, dt * (4 + 4 * depth[g]));
      const radius = Math.max(9, ring + pull[g]);
      let px = radius * Math.cos(spin[g]), py = radius * Math.sin(spin[g]);
      let show = ease(mine) * ease((linger - age) / leave[g]) * (1 - gone * gone * gone);
      const shine = .5 + .5 * noise(g * 7.3, age * 2.2);
      // Bolder as they come near: faint far out, a little clearer close in.
      const bold = .5 + 1.1 * near * near;
      if (gone > 0) {
        if (!caught) spook();
        const since = time - fled;
        if (since > react[g]) {
          // Each makes for the shared shelter by its own way: its own pace,
          // its own grip on the turn, a sway of its own across the path.
          const ax = aimX[g] - fx[g], ay = aimY[g] - fy[g], left = Math.hypot(ax, ay) || 1;
          const sway = Math.sin(since * (3 + 2 * depth[g]) + phase[g]) * .14;
          let wantX = (ax - ay * sway) / left * dash[g], wantY = (ay + ax * sway) / left * dash[g];
          // Afraid of the pointer: a grain that would pass it goes around.
          const ox = mouseX >= 0 ? mouseX - markX : 0, oy = mouseX >= 0 ? mouseY - markY : 0;
          const bx = fx[g] - ox, by = fy[g] - oy, gap = Math.hypot(bx, by) || 1;
          if (gap < 70) {
            const fear = (70 - gap) / 70;
            const way = (bx * ay - by * ax) >= 0 ? 1 : -1;
            wantX += (bx / gap) * 420 * fear - (by / gap) * way * 300 * fear;
            wantY += (by / gap) * 420 * fear + (bx / gap) * way * 300 * fear;
          }
          fvx[g] += (wantX - fvx[g]) * Math.min(1, dt * grip[g]);
          fvy[g] += (wantY - fvy[g]) * Math.min(1, dt * grip[g]);
          fx[g] += fvx[g] * dt; fy[g] += fvy[g] * dt;
        }
        px = fx[g]; py = fy[g];
        // Fade as it nears the shelter, as if the dark took it in.
        const home = Math.hypot(aimX[g] - px, aimY[g] - py) / (span0[g] || 1);
        show *= Math.min(1, home * 1.2) * (1 - ease(since / .8));
      } else { atX[g] = px; atY[g] = py; }
      pen.globalAlpha = Math.min(.3, fleck * show * shine * bold);
      pen.beginPath();
      pen.arc(px, py, (1.2 + .25 * (g % 3)) * (1 + .35 * near), 0, Math.PI * 2);
      pen.fill();
    }
    pen.restore();
  }

  // Crossing from bank to bank takes an uneven length of time. The
  // surface can keep moving even when the thing below has stopped.
  let side = Math.random() < .5 ? -1 : 1;
  let fromX = .5, fromY = .57, toY = .38;
  let time = 0, last = 0, departed = 0, due = first, seen = -1, startled = Infinity;
  function disturb(event) {
    last = time;
    if (event.type === "pointermove" && event.pointerType === "mouse" && !event.buttons) {
      mouseX = event.clientX; mouseY = event.clientY;
    } else {
      mouseX = -1;
    }
    if (fled === Infinity) fled = time;
    if (seen >= 0 && time > seen + lead && startled === Infinity) startled = time;
  }
  function draw() {
    const ready = Math.max(due, last + quiet);
    if (seen < 0 && time >= ready) seen = ready;
    let age = seen < 0 ? 0 : time - seen;
    if (age >= end) {
      fromX = .5 + side * .32; fromY = toY;
      side = -side; toY = .22 + Math.random() * .52;
      departed = time; due = time + wait + Math.random() * vary;
      seen = -1; startled = Infinity; age = 0;
    }
    const t = time * speed;
    const along = ease((time - departed) / (due - departed));
    const x = fromX + (.5 + side * .32 - fromX) * along + .02 * Math.sin(t * 1.6);
    const y = fromY + (toY - fromY) * along + .09 * Math.cos(t);
    const lift = ease(age / lead) * ease((end - age) / settle);
    const gap = ease((age - lead) / part) * ease((closeAt + shut - age) / shut);
    pen.clearRect(0, 0, W, H);
    pen.save();
    pen.translate(x * W, y * H);
    pen.rotate(.14 * Math.sin(t * .7 + 3));
    current(t, lift);
    if (gap > 0) {
      pen.scale(side, 1);
      opening(age, gap, ease((time - startled) / flinch));
    }
    pen.restore();

    // One chance per crossing. Leave a quiet stretch before the ice parts.
    if (called < departed && along >= .5 && time >= last + quiet && time <= due - quiet) {
      chooseMark(x * W, y * H);
    }
    lure();
  }

  // Count only time spent here, so returning to the tab can't skip
  // straight to the middle of a glimpse. Leave the sky bare for stillness.
  let frame = 0, origin;
  let drawn = 0;
  function tick(now) {
    frame = requestAnimationFrame(tick);
    // No more than 60 frames a second, on a faster screen too.
    if (now - drawn < 15) return;
    drawn = now;
    time = (now - origin) / 1000;
    draw();
  }
  function run() {
    cancelAnimationFrame(frame);
    if (reduce.matches) {
      sky.width = 0;
      return;
    }
    if (document.hidden) return;
    size();
    origin = performance.now() - time * 1000;
    frame = requestAnimationFrame(tick);
  }
  window.addEventListener("pointermove", disturb, { passive: true });
  window.addEventListener("pointerdown", disturb, { passive: true });
  document.documentElement.addEventListener("pointerleave", disturb);
  window.addEventListener("blur", disturb);
  window.addEventListener("scroll", disturb, { passive: true });
  window.addEventListener("keydown", disturb);
  window.addEventListener("resize", size);
  document.addEventListener("visibilitychange", run);
  reduce.addEventListener("change", run);
  run();
})();
