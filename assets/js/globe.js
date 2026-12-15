// 3D network globe for the hero section: a sphere of connected nodes drawn on a 2D canvas.
// It turns slowly on its own; drag (or swipe sideways) to rotate it. Respects reduced-motion settings.
(function () {
  var canvas = document.getElementById('hero-globe');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Points spread evenly over a unit sphere (Fibonacci lattice).
  var N = 130, pts = [], golden = Math.PI * (3 - Math.sqrt(5));
  for (var i = 0; i < N; i++) {
    var y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = golden * i;
    pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
  }

  // Link each point to its close neighbours.
  var pairs = [];
  for (var a = 0; a < N; a++) {
    for (var b = a + 1; b < N; b++) {
      var dx = pts[a][0] - pts[b][0], dy = pts[a][1] - pts[b][1], dz = pts[a][2] - pts[b][2];
      if (dx * dx + dy * dy + dz * dz < 0.12) pairs.push([a, b]);
    }
  }

  var rotY = 0.5, rotX = -0.3, baseSpin = 0.004, spin = baseSpin;
  var dragging = false, lastX = 0, lastY = 0, running = false, visible = true;
  var W = 0, H = 0;

  function resize() {
    var rect = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = rect.width;
    H = rect.height;
    canvas.width = Math.max(1, Math.round(W * dpr));
    canvas.height = Math.max(1, Math.round(H * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(time) {
    ctx.clearRect(0, 0, W, H);
    var cy = Math.cos(rotY), sy = Math.sin(rotY), cx = Math.cos(rotX), sx = Math.sin(rotX);
    var R = Math.min(W, H) * 0.31, P = new Array(N);

    for (var i = 0; i < N; i++) {
      var p = pts[i];
      var x = p[0] * cy + p[2] * sy;
      var z = -p[0] * sy + p[2] * cy;
      var y = p[1] * cx - z * sx;
      z = p[1] * sx + z * cx;
      var s = 3 / (3 + z); // perspective: nearer points (negative z) draw larger
      P[i] = [W / 2 + x * R * s, H / 2 + y * R * s, z, s];
    }

    ctx.lineWidth = 1;
    for (var k = 0; k < pairs.length; k++) {
      var A = P[pairs[k][0]], B = P[pairs[k][1]];
      var front = (2 - A[2] - B[2]) / 4; // 0 = back of the globe, 1 = front
      ctx.strokeStyle = 'rgba(34, 211, 238, ' + (0.05 + front * 0.4).toFixed(3) + ')';
      ctx.beginPath();
      ctx.moveTo(A[0], A[1]);
      ctx.lineTo(B[0], B[1]);
      ctx.stroke();
    }

    for (var j = 0; j < N; j++) {
      var Q = P[j], depth = (1 - Q[2]) / 2, hot = j % 11 === 0;
      var pulse = hot && !reduceMotion ? 1 + 0.5 * Math.sin(time / 450 + j) : 1;
      ctx.fillStyle = hot
        ? 'rgba(34, 211, 238, ' + (0.45 + depth * 0.55).toFixed(3) + ')'
        : 'rgba(226, 232, 240, ' + (0.2 + depth * 0.7).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(Q[0], Q[1], (hot ? 2.8 : 1.7) * Q[3] * pulse, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function frame(time) {
    if (!running) return;
    if (!dragging) {
      rotY += spin;
      spin += (baseSpin - spin) * 0.02; // ease back to the idle speed after a flick
    }
    draw(time);
    requestAnimationFrame(frame);
  }

  function start() {
    if (!running && !reduceMotion && visible) {
      running = true;
      requestAnimationFrame(frame);
    }
  }

  function stop() {
    running = false;
  }

  canvas.addEventListener('pointerdown', function (e) {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    var mx = e.clientX - lastX, my = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    rotY += mx * 0.008;
    rotX = Math.max(-1.2, Math.min(1.2, rotX + my * 0.008));
    spin = Math.max(-0.08, Math.min(0.08, mx * 0.008));
    if (!running) draw(performance.now());
  });

  function release() {
    dragging = false;
  }
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) start(); else stop();
    }).observe(canvas);
  }

  window.addEventListener('resize', function () {
    resize();
    if (!running) draw(performance.now());
  });

  resize();
  draw(0);
  start();
})();
