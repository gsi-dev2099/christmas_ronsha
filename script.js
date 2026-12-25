/* ==========================================================================
   PERSONALIZA AQUÍ TU CARTA EN 10 SEGUNDOS
   Edita solo los textos entre comillas dentro de CARTA_CONFIG.
   ========================================================================== */
const CARTA_CONFIG = {
  // Nombre o apodo cariñoso de tu pareja (aparece en el sobre)
  destinatario: 'Sharon',

  // Tu firma al final de la carta
  remitente: 'Con todo mi amor, siempre tuyo',

  // Fecha o dedicatoria superior
  fecha: 'Navidad · 25 de diciembre',

  // Saludo manuscrito al abrir la carta
  saludo: 'Mi querida Sharon,',

  // Párrafos principales de la carta (puedes añadir o editar los que quieras)
  parrafos: [
    'Quería regalarte unas palabras tranquilas en medio de todo el ruido de diciembre, para que cuando las leas sepas lo mucho que significas para mí. Otro año está por terminar, y si miro atrás, lo mejor de todos mis días tiene que ver contigo.',
    'Gracias por caminar a mi lado en los momentos luminosos y también en los días cansados, cuando un abrazo tuyo basta para poner el mundo en calma. Contigo he aprendido que el hogar no es un lugar en el mapa, sino ese instante en el que nos miramos y todo encaja.',
    'Le agradezco mucho a Dios y a la vida por haberme puesto en tu camino y por coincidir contigo. Eres lo mejor que pudo llegar a mi vida; aunque no me lo esperaba —incluso cuando ya nos conocíamos y estábamos ahí—, esta coincidencia tan linda de tenerte hoy como mi novia, la mujer que tanto quiero, ha sido algo muy bonito.',
    'Agradezco cada risa compartida, nuestras charlas largas sin mirar el reloj, tu paciencia, tu ternura y esa forma tan tuya de hacer especiales hasta los planes más sencillos.',
    'Esta Navidad no necesito pedir grandes cosas: me basta con seguir cuidándonos, sumando recuerdos, celebrando tus logros y abrazándonos fuerte en todo lo que venga juntos. Feliz Navidad, Sharon, gracias por existir en mi vida.'
  ],

  // Entre 4 y 6 tarjetas cortas de "Gracias por..."
  razonesGracias: [
    {
      titulo: 'Tu risa contagiosa',
      detalle: 'Por iluminar hasta los días grises y convertir cualquier momento sencillo en mi favorito.'
    },
    {
      titulo: 'Tu apoyo incondicional',
      detalle: 'Por escucharme con el corazón, sostenerme cuando dudo y creer en nosotros.'
    },
    {
      titulo: 'Los pequeños detalles',
      detalle: 'Por tus ocurrencias, los momentos inesperados, tus miradas y esa forma tan única que me hace enamorarme aún más de ti.'
    },
    {
      titulo: 'Nuestra paz juntos',
      detalle: 'Por ser mi refugio, mi calma al final del día y el lugar al que siempre quiero volver.'
    },
    {
      titulo: 'Todo lo que viene',
      detalle: 'Por cada aventura, viaje y Navidad que todavía nos falta estrenar de la mano.'
    }
  ],

  // Deseo final justo antes de la firma
  deseoFinal: 'Que esta Navidad nos regale calma, salud, abrazos largos y mil motivos más para seguir eligiéndonos cada día.',

  // Texto del botón sorpresa al final de la carta
  etiquetaBotonSorpresa: 'Abrir mi abrazo',

  // Mensaje extra que aparece al pulsar el botón sorpresa
  mensajeSorpresa:
    'Este abrazo vale por mil besos, una noche de película y manta sin prisas, y la promesa de seguir cuidando lo nuestro con el mismo cariño de hoy. ¡Feliz Navidad, Sharon, te quiero muchísimo!'
};

/* ==========================================================================
   Lógica de la experiencia (sobre, carta, nieve, partículas y música)
   ========================================================================== */
(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Elementos del DOM
  const envelopeStage = document.getElementById('envelope-stage');
  const openEnvelopeBtn = document.getElementById('open-envelope-btn');
  const closeEnvelopeBtn = document.getElementById('close-envelope-btn');
  const letterStage = document.getElementById('letter-stage');

  const envelopeDatePreview = document.getElementById('envelope-date-preview');
  const envelopeRecipient = document.getElementById('envelope-recipient');
  const waxInitials = document.getElementById('wax-initials');

  const letterDate = document.getElementById('letter-date');
  const letterGreeting = document.getElementById('letter-greeting');
  const letterParagraphs = document.getElementById('letter-paragraphs');
  const gratitudeList = document.getElementById('gratitude-list');
  const letterWish = document.getElementById('letter-wish');
  const letterSignature = document.getElementById('letter-signature');

  const surpriseBtn = document.getElementById('surprise-btn');
  const surpriseBtnLabel = document.getElementById('surprise-btn-label');
  const surprisePanel = document.getElementById('surprise-panel');
  const surpriseMessage = document.getElementById('surprise-message');

  const snowCanvas = document.getElementById('snow-canvas');
  const snowToggleBtn = document.getElementById('snow-toggle');
  const musicToggleBtn = document.getElementById('music-toggle');
  const musicStatusText = document.getElementById('music-status-text');

  /**
   * Obtiene 1 o 2 iniciales limpias para el sello de lacre.
   */
  function getInitials(name) {
    const cleaned = String(name || '')
      .trim()
      .replace(/[^\p{L}\s]/gu, ' ')
      .split(/\s+/)
      .filter(Boolean);

    if (cleaned.length === 0) return '♥';
    if (cleaned.length === 1) return cleaned[0].slice(0, 2).toUpperCase();
    return (cleaned[0][0] + cleaned[1][0]).toUpperCase();
  }

  /**
   * Rellena el contenido de forma segura usando textContent (sin innerHTML).
   */
  function hydrateContent() {
    envelopeDatePreview.textContent = CARTA_CONFIG.fecha;
    envelopeRecipient.textContent = CARTA_CONFIG.destinatario;
    waxInitials.textContent = getInitials(CARTA_CONFIG.destinatario);

    openEnvelopeBtn.setAttribute(
      'aria-label',
      `Abrir carta de Navidad para ${CARTA_CONFIG.destinatario}`
    );

    letterDate.textContent = CARTA_CONFIG.fecha;
    letterGreeting.textContent = CARTA_CONFIG.saludo;
    letterWish.textContent = CARTA_CONFIG.deseoFinal;
    letterSignature.textContent = CARTA_CONFIG.remitente;

    surpriseBtnLabel.textContent = CARTA_CONFIG.etiquetaBotonSorpresa;
    surpriseMessage.textContent = CARTA_CONFIG.mensajeSorpresa;

    // Párrafos
    letterParagraphs.textContent = '';
    CARTA_CONFIG.parrafos.forEach((texto) => {
      const p = document.createElement('p');
      p.textContent = texto;
      letterParagraphs.appendChild(p);
    });

    // Tarjetas de agradecimiento
    gratitudeList.textContent = '';
    CARTA_CONFIG.razonesGracias.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = 'gratitude-card';

      const kicker = document.createElement('span');
      kicker.className = 'gratitude-card-kicker';
      kicker.textContent = `Gracias ${String(index + 1).padStart(2, '0')}`;
      li.appendChild(kicker);

      if (typeof item === 'string') {
        const title = document.createElement('h4');
        title.className = 'gratitude-card-title';
        title.textContent = item;
        li.appendChild(title);
      } else {
        const title = document.createElement('h4');
        title.className = 'gratitude-card-title';
        title.textContent = item.titulo || '';
        li.appendChild(title);

        if (item.detalle) {
          const detail = document.createElement('p');
          detail.className = 'gratitude-card-text';
          detail.textContent = item.detalle;
          li.appendChild(detail);
        }
      }

      gratitudeList.appendChild(li);
    });
  }

  /* ========================================================================
     SOBRE Y TRANSICIÓN A LA CARTA
     ======================================================================== */
  let isTransitioning = false;

  function openEnvelope() {
    if (isTransitioning || !letterStage.hidden) return;
    isTransitioning = true;

    openEnvelopeBtn.setAttribute('aria-expanded', 'true');

    if (prefersReducedMotion.matches) {
      envelopeStage.hidden = true;
      letterStage.hidden = false;
      letterStage.focus({ preventScroll: false });
      isTransitioning = false;
      return;
    }

    openEnvelopeBtn.classList.add('is-opening');

    window.setTimeout(() => {
      envelopeStage.classList.add('is-leaving');
    }, 340);

    window.setTimeout(() => {
      envelopeStage.hidden = true;
      envelopeStage.classList.remove('is-leaving');
      openEnvelopeBtn.classList.remove('is-opening');

      letterStage.hidden = false;
      letterStage.classList.add('is-entering');
      letterStage.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'smooth' });

      window.setTimeout(() => {
        letterStage.classList.remove('is-entering');
        isTransitioning = false;
      }, 700);
    }, 720);
  }

  function closeEnvelope() {
    if (isTransitioning || letterStage.hidden) return;
    isTransitioning = true;

    letterStage.hidden = true;
    envelopeStage.hidden = false;
    openEnvelopeBtn.setAttribute('aria-expanded', 'false');

    // Reinicia el panel sorpresa para volver a vivirlo al reabrir
    surprisePanel.hidden = true;
    surpriseBtn.setAttribute('aria-expanded', 'false');

    window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? 'auto' : 'smooth' });
    openEnvelopeBtn.focus({ preventScroll: true });
    isTransitioning = false;
  }

  /* ========================================================================
     LIENZO DE NIEVE SUAVE Y ESTRELLITAS DORADAS
     ======================================================================== */
  const ctx = snowCanvas.getContext('2d');
  let width = 0;
  let height = 0;
  let snowflakes = [];
  let sparkles = [];
  let animationFrameId = null;
  let snowEnabled = !prefersReducedMotion.matches;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    snowCanvas.width = Math.floor(width * dpr);
    snowCanvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetFlakes = Math.min(52, Math.max(24, Math.floor(width / 22)));
    while (snowflakes.length < targetFlakes) {
      snowflakes.push(createSnowflake(true));
    }
    if (snowflakes.length > targetFlakes) {
      snowflakes.length = targetFlakes;
    }
  }

  function createSnowflake(randomY = false) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -10,
      radius: 1.1 + Math.random() * 2.2,
      speedY: 0.35 + Math.random() * 0.75,
      drift: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.28 + Math.random() * 0.52
    };
  }

  function drawStar(x, y, radius, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = `rgba(229, 190, 115, ${alpha})`;
    ctx.beginPath();
    for (let i = 0; i < 4; i += 1) {
      const angle = (i * Math.PI) / 2;
      ctx.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
      ctx.lineTo(
        Math.cos(angle + Math.PI / 4) * (radius * 0.36),
        Math.sin(angle + Math.PI / 4) * (radius * 0.36)
      );
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawHeart(x, y, size, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 14, size / 14);
    ctx.fillStyle = `rgba(229, 146, 158, ${alpha})`;
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.bezierCurveTo(-7, -2, -7, -9, 0, -4);
    ctx.bezierCurveTo(7, -9, 7, -2, 0, 4);
    ctx.fill();
    ctx.restore();
  }

  function spawnSurpriseBurst() {
    if (prefersReducedMotion.matches) return;

    const originX = width / 2;
    const originY = Math.min(height * 0.72, height - 100);
    const count = 34;

    for (let i = 0; i < count; i += 1) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const speed = 1.6 + Math.random() * 3.1;
      sparkles.push({
        x: originX + (Math.random() - 0.5) * 90,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        gravity: 0.032,
        size: 5 + Math.random() * 6,
        alpha: 0.95,
        decay: 0.008 + Math.random() * 0.006,
        kind: i % 3 === 0 ? 'heart' : 'star'
      });
    }

    ensureAnimationLoop();
  }

  function renderFrame() {
    ctx.clearRect(0, 0, width, height);

    if (snowEnabled) {
      for (let i = 0; i < snowflakes.length; i += 1) {
        const flake = snowflakes[i];
        flake.phase += 0.012;
        flake.y += flake.speedY;
        flake.x += flake.drift + Math.sin(flake.phase) * 0.22;

        if (flake.y > height + 10) {
          snowflakes[i] = createSnowflake(false);
        }
        if (flake.x > width + 10) flake.x = -10;
        if (flake.x < -10) flake.x = width + 10;

        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250, 245, 235, ${flake.opacity})`;
        ctx.fill();
      }
    }

    if (sparkles.length > 0) {
      for (let i = sparkles.length - 1; i >= 0; i -= 1) {
        const p = sparkles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          sparkles.splice(i, 1);
          continue;
        }

        if (p.kind === 'heart') {
          drawHeart(p.x, p.y, p.size, p.alpha);
        } else {
          drawStar(p.x, p.y, p.size, p.alpha);
        }
      }
    }

    if (snowEnabled || sparkles.length > 0) {
      animationFrameId = window.requestAnimationFrame(renderFrame);
    } else {
      animationFrameId = null;
    }
  }

  function ensureAnimationLoop() {
    if (!animationFrameId && (snowEnabled || sparkles.length > 0)) {
      animationFrameId = window.requestAnimationFrame(renderFrame);
    }
  }

  function updateSnowToggleUI() {
    snowToggleBtn.setAttribute('aria-pressed', String(snowEnabled));
    snowToggleBtn.setAttribute(
      'aria-label',
      snowEnabled ? 'Pausar efecto de nieve' : 'Activar efecto de nieve'
    );
  }

  function toggleSnow() {
    snowEnabled = !snowEnabled;
    updateSnowToggleUI();
    if (snowEnabled) {
      ensureAnimationLoop();
    } else if (sparkles.length === 0 && animationFrameId) {
      window.cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
      ctx.clearRect(0, 0, width, height);
    }
  }

  /* ========================================================================
     CAJA DE MÚSICA NAVIDEÑA (Web Audio API — 100% offline/sin MP3)
     Melodía suave de "Noche de Paz" con timbre cálido tipo caja de música.
     ======================================================================== */
  const MUSIC_BOX = {
    ctx: null,
    masterGain: null,
    isPlaying: false,
    timerId: null,
    stepIndex: 0,
    // [frecuencia Hz (0 = silencio), duración en pulsos]
    melody: [
      [392.0, 1.5], [440.0, 0.5], [392.0, 1.0], [329.63, 3.0],
      [392.0, 1.5], [440.0, 0.5], [392.0, 1.0], [329.63, 3.0],
      [587.33, 2.0], [587.33, 1.0], [493.88, 3.0],
      [523.25, 2.0], [523.25, 1.0], [392.0, 3.0],
      [440.0, 2.0], [440.0, 1.0], [523.25, 1.5], [493.88, 0.5], [440.0, 1.0],
      [392.0, 1.5], [440.0, 0.5], [392.0, 1.0], [329.63, 3.0],
      [440.0, 2.0], [440.0, 1.0], [523.25, 1.5], [493.88, 0.5], [440.0, 1.0],
      [392.0, 1.5], [440.0, 0.5], [392.0, 1.0], [329.63, 3.0],
      [587.33, 2.0], [587.33, 1.0], [698.46, 1.5], [587.33, 0.5], [493.88, 1.0],
      [523.25, 3.0], [659.25, 3.0],
      [523.25, 1.0], [392.0, 1.0], [329.63, 1.0], [392.0, 1.5], [349.23, 0.5], [293.66, 1.0],
      [261.63, 4.0], [0, 1.5]
    ]
  };

  function playChime(freq, durationSec) {
    if (!MUSIC_BOX.ctx || !MUSIC_BOX.masterGain || freq <= 0) return;

    const now = MUSIC_BOX.ctx.currentTime;
    const noteGain = MUSIC_BOX.ctx.createGain();
    const oscPrimary = MUSIC_BOX.ctx.createOscillator();
    const oscHarmonic = MUSIC_BOX.ctx.createOscillator();
    const harmonicGain = MUSIC_BOX.ctx.createGain();

    oscPrimary.type = 'sine';
    oscPrimary.frequency.setValueAtTime(freq, now);

    oscHarmonic.type = 'triangle';
    oscHarmonic.frequency.setValueAtTime(freq * 2, now);
    harmonicGain.gain.setValueAtTime(0.14, now);

    // Envolvente suave de caja de música (ataque corto y caída cálida)
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.32, now + 0.02);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(0.7, durationSec * 1.1));

    oscPrimary.connect(noteGain);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    noteGain.connect(MUSIC_BOX.masterGain);

    oscPrimary.start(now);
    oscHarmonic.start(now);

    const stopTime = now + Math.max(0.75, durationSec * 1.15);
    oscPrimary.stop(stopTime);
    oscHarmonic.stop(stopTime);
  }

  function scheduleNextNote() {
    if (!MUSIC_BOX.isPlaying) return;

    const beatMs = 450;
    const [freq, beats] = MUSIC_BOX.melody[MUSIC_BOX.stepIndex];
    const durationMs = beats * beatMs;

    playChime(freq, durationMs / 1000);
    MUSIC_BOX.stepIndex = (MUSIC_BOX.stepIndex + 1) % MUSIC_BOX.melody.length;

    MUSIC_BOX.timerId = window.setTimeout(scheduleNextNote, durationMs);
  }

  function startMusic() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      musicStatusText.textContent = 'Sin audio';
      return;
    }

    if (!MUSIC_BOX.ctx) {
      MUSIC_BOX.ctx = new AudioCtx();
      MUSIC_BOX.masterGain = MUSIC_BOX.ctx.createGain();
      MUSIC_BOX.masterGain.gain.setValueAtTime(0.18, MUSIC_BOX.ctx.currentTime);
      MUSIC_BOX.masterGain.connect(MUSIC_BOX.ctx.destination);
    }

    if (MUSIC_BOX.ctx.state === 'suspended') {
      MUSIC_BOX.ctx.resume();
    }

    MUSIC_BOX.masterGain.gain.cancelScheduledValues(MUSIC_BOX.ctx.currentTime);
    MUSIC_BOX.masterGain.gain.setTargetAtTime(0.18, MUSIC_BOX.ctx.currentTime, 0.08);
    MUSIC_BOX.isPlaying = true;
    MUSIC_BOX.stepIndex = 0;

    musicToggleBtn.setAttribute('aria-pressed', 'true');
    musicToggleBtn.setAttribute('aria-label', 'Pausar música navideña suave');
    musicStatusText.textContent = 'Música: On';

    scheduleNextNote();
  }

  function stopMusic() {
    MUSIC_BOX.isPlaying = false;
    if (MUSIC_BOX.timerId) {
      window.clearTimeout(MUSIC_BOX.timerId);
      MUSIC_BOX.timerId = null;
    }
    if (MUSIC_BOX.ctx && MUSIC_BOX.masterGain) {
      MUSIC_BOX.masterGain.gain.setTargetAtTime(0.0001, MUSIC_BOX.ctx.currentTime, 0.08);
    }
    musicToggleBtn.setAttribute('aria-pressed', 'false');
    musicToggleBtn.setAttribute('aria-label', 'Activar música navideña suave');
    musicStatusText.textContent = 'Música';
  }

  function toggleMusic() {
    if (MUSIC_BOX.isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  }

  /* ========================================================================
     BOTÓN SORPRESA ("ABRIR MI ABRAZO")
     ======================================================================== */
  function handleSurpriseClick() {
    const isOpen = !surprisePanel.hidden;

    if (!isOpen) {
      surprisePanel.hidden = false;
      surpriseBtn.setAttribute('aria-expanded', 'true');
      spawnSurpriseBurst();
    } else {
      // Permite volver a lanzar el efecto dorado aunque ya esté abierto el mensaje
      spawnSurpriseBurst();
    }
  }

  /* ========================================================================
     INICIALIZACIÓN Y EVENTOS
     ======================================================================== */
  hydrateContent();
  resizeCanvas();
  updateSnowToggleUI();
  ensureAnimationLoop();

  window.addEventListener('resize', resizeCanvas, { passive: true });
  openEnvelopeBtn.addEventListener('click', openEnvelope);
  closeEnvelopeBtn.addEventListener('click', closeEnvelope);
  surpriseBtn.addEventListener('click', handleSurpriseClick);
  snowToggleBtn.addEventListener('click', toggleSnow);
  musicToggleBtn.addEventListener('click', toggleMusic);

  prefersReducedMotion.addEventListener('change', (event) => {
    if (event.matches && snowEnabled) {
      snowEnabled = false;
      updateSnowToggleUI();
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      ctx.clearRect(0, 0, width, height);
    }
  });
})();
