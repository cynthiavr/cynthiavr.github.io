'use strict';

// Ambient glow particles behind the portfolio cards and inside the project viewer.
// Nord Frost/Aurora colours, slow drift and a soft twinkle.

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
  const density = options.density || 28000;
  const maxParticles = options.maxParticles || 85;
  const minParticles = options.minParticles || 30;
  const alphaBoost = options.alphaBoost || 1;
  const blur = options.blur || 18;

  let width = 0;
  let height = 0;
  let particles = [];
  let animationId = 0;
  let running = false;

  const createParticle = () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.8 + 0.8,
    vx: (Math.random() - 0.5) * 0.10,
    vy: (Math.random() - 0.5) * 0.10,
    alpha: (Math.random() * 0.45 + 0.15) * alphaBoost,
    color: glowColors[Math.floor(Math.random() * glowColors.length)],
    phase: Math.random() * Math.PI * 2
  });

  const particleCount = () =>
    Math.max(minParticles, Math.min(maxParticles, Math.round((width * height) / density)));

  const drawParticle = (particle, time) => {
    const twinkle = 0.72 + Math.sin(time * 0.0008 + particle.phase) * 0.28;
    const alpha = (particle.alpha * twinkle).toFixed(3);

    ctx.beginPath();
    ctx.fillStyle = `rgba(${particle.color}, ${alpha})`;
    ctx.shadowBlur = blur;
    ctx.shadowColor = `rgba(${particle.color}, 0.55)`;
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  };

  const draw = (time) => {
    ctx.clearRect(0, 0, width, height);

    for (const particle of particles) {
      drawParticle(particle, time);
    }
  };

  const animate = (time) => {
    if (!running) return;

    ctx.clearRect(0, 0, width, height);

    for (const particle of particles) {
      particle.x += particle.vx;
      particle.y += particle.vy;

      if (particle.x < -20) particle.x = width + 20;
      if (particle.x > width + 20) particle.x = -20;
      if (particle.y < -20) particle.y = height + 20;
      if (particle.y > height + 20) particle.y = -20;

      drawParticle(particle, time);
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
  density: 22000,
  maxParticles: 70,
  minParticles: 26,
  alphaBoost: 1.15,
  blur: 22
});

if (modalGlow) {
  window.addEventListener('project-modal:open', () => modalGlow.start());
  window.addEventListener('project-modal:close', () => modalGlow.stop());
}
