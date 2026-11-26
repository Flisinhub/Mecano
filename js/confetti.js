// =============================================================================
// CONFETI CELEBRATORIO EN CANVAS
// =============================================================================

const CONFETTI_COLORS = [
  "#ff7675",
  "#74b9ff",
  "#ffeaa7",
  "#55efc4",
  "#a29bfe",
  "#fd79a8",
  "#ffd32a",
  "#00cec9"
];

/** Lanza una lluvia celebratoria de confeti en #confetti-canvas. */
export function launchConfetti(duration = 2600) {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = Array.from({ length: 90 }, () => ({
    x: canvas.width / 2 + (Math.random() - 0.5) * 260,
    y: canvas.height * 0.45 + (Math.random() - 0.5) * 120,
    vx: (Math.random() - 0.5) * 16,
    vy: (Math.random() - 1) * 14 - 3,
    size: Math.random() * 9 + 5,
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    rotation: Math.random() * 360,
    vRot: (Math.random() - 0.5) * 12,
    opacity: 1
  }));

  const startTime = Date.now();

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const elapsed = Date.now() - startTime;

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.38;
      p.rotation += p.vRot;

      if (elapsed > duration * 0.7) {
        p.opacity = Math.max(0, 1 - (elapsed - duration * 0.7) / (duration * 0.3));
      }

      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });

    if (elapsed < duration) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  requestAnimationFrame(animate);
}
