(function () {
  const canvas = document.getElementById('waveCanvas');
  const ctx = canvas.getContext('2d');

  let width, height;
  let animId;

  const WAVE_COUNT = 5;
  const waves = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function initWaves() {
    waves.length = 0;
    for (let i = 0; i < WAVE_COUNT; i++) {
      waves.push({
        amplitude: 40 + Math.random() * 60,
        frequency: 0.003 + Math.random() * 0.004,
        speed: 0.004 + Math.random() * 0.006,
        phase: Math.random() * Math.PI * 2,
        yOffset: height * (0.2 + (i / WAVE_COUNT) * 0.7),
        alpha: 0.04 + (i / WAVE_COUNT) * 0.07,
        thickness: 1 + Math.random() * 1.5,
      });
    }
  }

  function drawWave(wave, time) {
    ctx.beginPath();
    ctx.lineWidth = wave.thickness;
    ctx.strokeStyle = `rgba(79, 195, 247, ${wave.alpha})`;

    for (let x = 0; x <= width; x += 2) {
      const y =
        wave.yOffset +
        Math.sin(x * wave.frequency + wave.phase + time * wave.speed) *
          wave.amplitude +
        Math.sin(x * wave.frequency * 1.7 + wave.phase * 0.5 + time * wave.speed * 0.6) *
          (wave.amplitude * 0.4);

      if (x === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  }

  let startTime = null;

  function animate(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = (timestamp - startTime) / 1000;

    ctx.clearRect(0, 0, width, height);

    waves.forEach((wave) => drawWave(wave, elapsed));

    animId = requestAnimationFrame(animate);
  }

  function init() {
    resize();
    initWaves();
    cancelAnimationFrame(animId);
    animate(0);
  }

  window.addEventListener('resize', () => {
    resize();
    initWaves();
  });

  init();
})();