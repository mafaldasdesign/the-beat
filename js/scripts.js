/* FADE IN AND FADE OUT LINKS */

var links = document.querySelectorAll("a");
var body = document.body;

links.forEach(function(link){

  link.onclick = function(e){

    if(this.target === "_blank"){
      return true;
    }

    e.preventDefault();

    var destino = this.href;

    body.classList.add("fade-out");

    setTimeout(function(){
      window.location.href = destino;
    }, 200);

  }

});

/* MENU */

var menu = document.querySelector(".menu");
var hb = document.querySelector(".hamburguer");
var closeBtn = document.querySelector(".menu-close");

hb.onclick = function(){
  menu.classList.add("active");
}

closeBtn.onclick = function(){
  menu.classList.remove("active");
}

/* BARRAS DE ANIMAÇÃO */

var animacao = document.querySelector(".animacao");

if (animacao) {
  var numberOfBars = 24;

  for (let i = 0; i < numberOfBars; i++) {
    var wrapper = document.createElement("div");
    wrapper.classList.add("bar-wrapper");

    var barBg = document.createElement("div");
    barBg.classList.add("bar-bg");

    var barActive = document.createElement("div");
    barActive.classList.add("bar-active");

    wrapper.appendChild(barBg);
    wrapper.appendChild(barActive);

    animacao.appendChild(wrapper);
  }

  function animateBars() {
    var activeBars = document.querySelectorAll(".bar-active");

    activeBars.forEach((bar) => {
      bar.style.height = `${Math.random() * 500 }px`;
    });
  }

  var speed = document.body.dataset.speed || 300;

  setInterval(animateBars, speed);
}


/** CONTAGEM NUMEROS **/

document.addEventListener("DOMContentLoaded", () => {
  var counters = document.querySelectorAll(".conquistas-content h3[data-target]");

  var observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      var el       = entry.target;
      var target   = parseInt(el.dataset.target);
      var suffix   = el.dataset.suffix || "";
      var stepTime = Math.max(Math.floor(1000 / target), 20);
      var current    = 0;

      var timer = setInterval(() => {
        current++;
        el.textContent = current + suffix;
        if (current >= target) {
          el.textContent = target + suffix;
          clearInterval(timer);
        }
      }, stepTime);

      observer.unobserve(el);
    });
  }, { threshold: 0.3 });

  counters.forEach(el => observer.observe(el));
});

/** ANIMACAO INDEX **/

var canvas = document.getElementById('c');

if (canvas) {
  var ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  var bpm = 120;
  var velocidade = 6;
  var glitchFreq = 10;
  var maxCirculos = 20;
  var tamanhos = new Array(maxCirculos).fill(0);
  var ativo = new Array(maxCirculos).fill(false);

  var frameCount = 0;
  var glitchX = 0, glitchY = 0, glitchW = 0, glitchH = 0;
  var lastTime = null;
  var targetFPS = 60;

  function intervaloFrames() {
    return (60.0 / bpm) * 60.0;
  }

  function criarCirculo() {
    for (let i = 0; i < maxCirculos; i++) {
      if (!ativo[i]) {
        tamanhos[i] = 0;
        ativo[i] = true;
        break;
      }
    }
  }

  function random(min, max) {
    if (max === undefined) { max = min; min = 0; }
    return Math.random() * (max - min) + min;
  }

  function draw() {
    var W = canvas.width;
    var H = canvas.height;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);

    if (frameCount % Math.round(intervaloFrames()) === 0) {
      criarCirculo();
    }

    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2;
    for (var i = 0; i < maxCirculos; i++) {
      if (ativo[i]) {
        tamanhos[i] += velocidade;
        ctx.beginPath();
        ctx.arc(W / 2, H / 2, tamanhos[i] / 2, 0, Math.PI * 2);
        ctx.stroke();
        if (tamanhos[i] > Math.max(W, H) * 1.5) {
          ativo[i] = false;
        }
      }
    }

    if (frameCount % glitchFreq === 0) {
      glitchX = random(W);
      glitchY = random(H);
      glitchW = random(100, W - 100);
      glitchH = random(100, H - 100);
    }

    ctx.fillStyle = 'rgba(255, 0, 0, 0.78)';
    ctx.fillRect(glitchX, glitchY, glitchW, glitchH);

    frameCount++;
  }

  function loop(ts) {
    if (!lastTime) lastTime = ts;
    if (ts - lastTime >= 1000 / targetFPS) {
      draw();
      lastTime = ts;
    }
    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
}

(function (global) {
  function initWave(canvasId, opts) {
    opts = opts || {};
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const SPEED    = opts.speed      || 0.4;
    const TRAIL    = opts.trail      || 420;
    const W        = opts.wavelength || 18;
    const MIN_AMP  = opts.minAmp     || 20;
    const MAX_AMP  = opts.maxAmp     || 70;
    const COLOR    = opts.color      || null;
    const LINE     = opts.lineWidth  || 2;

    function resize() {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const isDark = () => window.matchMedia('(prefers-color-scheme: dark)').matches;

    let x = 0;
    let history = [];

    const amps = [];
    const ampTargets = [];
    for (let i = 0; i < 200; i++) {
      amps[i]       = MIN_AMP + Math.random() * (MAX_AMP - MIN_AMP);
      ampTargets[i] = MIN_AMP + Math.random() * (MAX_AMP - MIN_AMP);
    }

    function getAmp(px) {
      const idx  = Math.floor(px / (W * 2));
      const next = idx + 1;
      const t    = (px % (W * 2)) / (W * 2);
      return amps[idx % amps.length] * (1 - t) + amps[next % amps.length] * t;
    }

    function draw() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      x += SPEED;

      for (let i = 0; i < amps.length; i++) {
        amps[i] += (ampTargets[i] - amps[i]) * 0.004;
        if (Math.abs(ampTargets[i] - amps[i]) < 0.3) {
          ampTargets[i] = MIN_AMP + Math.random() * (MAX_AMP - MIN_AMP);
        }
      }

      const amp   = getAmp(x);
      const phase = (x / W) * Math.PI;
      const cy    = h / 2 + Math.sin(phase) * amp;

      history.push({ x, y: cy });
      if (history.length > TRAIL / SPEED) history.shift();
      if (history.length < 2) { requestAnimationFrame(draw); return; }

      const color = COLOR || (isDark() ? '255,255,255' : '0,0,0');

      ctx.beginPath();
      ctx.strokeStyle = `rgba(${color}, 0.85)`;
      ctx.lineWidth   = LINE;
      ctx.lineJoin    = 'round';

      const offset = x - w + 40;
      ctx.moveTo(history[0].x - offset, history[0].y);
      for (let i = 1; i < history.length; i++) {
        ctx.lineTo(history[i].x - offset, history[i].y);
      }
      ctx.stroke();

      requestAnimationFrame(draw);
    }

    for (let i = 0; i < TRAIL / SPEED; i++) {
      x += SPEED;
      const amp   = getAmp(x);
      const phase = (x / W) * Math.PI;
      const cy    = canvas.height / 2 + Math.sin(phase) * amp;
      history.push({ x, y: cy });
    }

    draw();
  }

  global.initWave = initWave;

  document.addEventListener('DOMContentLoaded', function () {
    const el = document.getElementById('wave');
    if (el) initWave('wave', {
      color: '230,0,4',
      minAmp: 50,
      maxAmp: 250,
      trail: 2000,
      speed: 1,
      lineWidth: 5,
      wavelength: 50
    });
  });
})(window);

