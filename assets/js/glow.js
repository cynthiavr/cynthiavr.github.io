'use strict';

// Falling star-snow behind the portfolio cards and inside the project viewer.
// Nord Frost/Aurora colours, a gentle sway and a soft twinkle.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const glowColors = [
  '136, 192, 208', // nord8
  '143, 188, 187', // nord7
  '129, 161, 193', // nord9
  '180, 142, 173', // nord15
  '163, 190, 140'  // nord14
];

const createGlowField = (canvas, options = {}) => {
  if (!canvas) return null;

  const ctx = canvas.getContext('2d');
  const density = options.density || 10500;
  const maxParticles = options.maxParticles || 170;
  const minParticles = options.minParticles || 70;
  const alphaBoost = options.alphaBoost || 1;
  const blur = options.blur || 20;

  let width = 0;
  let height = 0;
  let particles = [];
  let animationId = 0;
  let running = false;

  const createParticle = () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.6 + 1.2,
    vx: (Math.random() - 0.5) * 0.18,
    vy: Math.random() * 0.55 + 0.28,
    sway: Math.random() * 0.6 + 0.3,
    alpha: (Math.random() * 0.45 + 0.35) * alphaBoost,
    color: glowColors[Math.floor(Math.random() * glowColors.length)],
    phase: Math.random() * Math.PI * 2,
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.01
  });

  const particleCount = () =>
    Math.max(minParticles, Math.min(maxParticles, Math.round((width * height) / density)));

  const drawStar = (particle, time) => {
    const twinkle = 0.75 + Math.sin(time * 0.001 + particle.phase) * 0.25;
    const alpha = (particle.alpha * twinkle).toFixed(3);
    const outer = particle.radius * 2.35;

    ctx.save();
    ctx.translate(particle.x, particle.y);
    ctx.rotate(particle.rotation);

    ctx.beginPath();
    ctx.moveTo(0, -outer);
    ctx.quadraticCurveTo(0, 0, outer, 0);
    ctx.quadraticCurveTo(0, 0, 0, outer);
    ctx.quadraticCurveTo(0, 0, -outer, 0);
    ctx.quadraticCurveTo(0, 0, 0, -outer);
    ctx.closePath();

    ctx.fillStyle = `rgba(${particle.color}, ${alpha})`;
    ctx.shadowBlur = blur;
    ctx.shadowColor = `rgba(${particle.color}, 0.68)`;
    ctx.fill();

    // small bright core
    ctx.beginPath();
    ctx.arc(0, 0, particle.radius * 0.4, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(236, 239, 244, ${(Number(alpha) * 0.55).toFixed(3)})`;
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.restore();
  };

  const draw = (time) => {
    ctx.clearRect(0, 0, width, height);

    for (const particle of particles) {
      drawStar(particle, time);
    }
  };

  const animate = (time) => {
    if (!running) return;

    ctx.clearRect(0, 0, width, height);

    for (const particle of particles) {
      particle.x += particle.vx + Math.sin(time * 0.001 + particle.phase) * 0.08 * particle.sway;
      particle.y += particle.vy;
      particle.rotation += particle.spin;

      if (particle.y > height + 24) {
        particle.y = -24;
        particle.x = Math.random() * width;
      }

      if (particle.x < -24) particle.x = width + 24;
      if (particle.x > width + 24) particle.x = -24;

      drawStar(particle, time);
    }

    animationId = requestAnimationFrame(animate);
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    particles = Array.from({ length: particleCount() }, createParticle);

    if (reduceMotion || !running) {
      draw(0);
    }
  };

  const start = () => {
    if (running) return;

    running = true;
    resize();
    draw(0);

    if (!reduceMotion) {
      animationId = requestAnimationFrame(animate);
    }
  };

  const stop = () => {
    running = false;
    cancelAnimationFrame(animationId);
  };

  window.addEventListener('resize', resize);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationId);
    } else if (running && !reduceMotion) {
      animationId = requestAnimationFrame(animate);
    }
  });

  resize();

  return { start, stop, resize };
};

const mainGlow = createGlowField(document.getElementById('glowCanvas'));

if (mainGlow) {
  mainGlow.start();
}

const modalGlow = createGlowField(document.getElementById('projectModalGlow'), {
  density: 10000,
  maxParticles: 130,
  minParticles: 50,
  alphaBoost: 1.2,
  blur: 24
});

if (modalGlow) {
  window.addEventListener('project-modal:open', () => modalGlow.start());
  window.addEventListener('project-modal:close', () => modalGlow.stop());
}
