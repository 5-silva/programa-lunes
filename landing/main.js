/* Lunes · landing
   1) Aparición de secciones al entrar en pantalla (IntersectionObserver).
   2) Escenas sticky: el scroll dentro de cada [data-scene] se convierte en un paso 1..N
      (atributo data-step) y en --progress (0..1) para el CSS. Sin dependencias.
   3) Flujo: una escena con data-flow="<media query>" deja de ser fija mientras la consulta se cumple
      (clase is-flow; el CSS muestra todos sus pasos apilados y el cálculo de pasos la ignora).
   4) Mapa de fases (#etapas): el segmento de la fase que cruza la franja de lectura se marca (is-active y
      aria-current="step"); los enlaces son anclas normales (#fase-n), sin JS propio.
   5) Nav: la píldora de vidrio fija pasa a .glass--dark mientras el fondo en tinta del paso 4 de #obesidad
      ("Nosotros vamos más allá…") está debajo de ella.
   6) Formulario de #dudas: vista previa; un envío válido no sale de la página y muestra un aviso en línea. */
(function () {
  'use strict';

  document.documentElement.classList.remove('no-js');

  /* ---- 1. Aparición ---- */
  var revealTargets = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('is-visible');
          io.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    for (var r = 0; r < revealTargets.length; r++) io.observe(revealTargets[r]);
  } else {
    for (var k = 0; k < revealTargets.length; k++) revealTargets[k].classList.add('is-visible');
  }

  /* ---- 2. Escenas ---- */
  var scenes = [];
  var sceneEls = document.querySelectorAll('[data-scene]');
  for (var e = 0; e < sceneEls.length; e++) {
    var scene = { el: sceneEls[e], steps: parseInt(sceneEls[e].getAttribute('data-steps'), 10) || 1, step: 0, flow: false };
    scenes.push(scene);
    if (sceneEls[e].hasAttribute('data-flow')) watchFlow(scene, sceneEls[e].getAttribute('data-flow'));
  }

  /* ---- 3. Flujo ---- */
  // Mientras la media query se cumple, la escena lleva la clase is-flow y no participa en el cálculo de pasos.
  function watchFlow(scene, query) {
    if (!window.matchMedia) return;
    var mq = window.matchMedia(query);
    function apply(matches) {
      scene.flow = matches;
      scene.step = 0; // al volver a modo fijo, el siguiente update vuelve a escribir data-step
      scene.el.classList.toggle('is-flow', matches);
      schedule();
    }
    apply(mq.matches);
    if (mq.addEventListener) mq.addEventListener('change', function (ev) { apply(ev.matches); });
    else if (mq.addListener) mq.addListener(function (ev) { apply(ev.matches); }); // Safari < 14
  }

  function update() {
    var vh = window.innerHeight;
    var i, scene;
    // Primero todas las lecturas de layout, después todas las escrituras (evita reflows forzados).
    for (i = 0; i < scenes.length; i++) {
      scenes[i].rect = scenes[i].el.getBoundingClientRect();
    }
    var navMid = nav ? nav.getBoundingClientRect().top + nav.offsetHeight / 2 : 0;
    var beyondRect = brain && brain.flow && beyondEl ? beyondEl.getBoundingClientRect() : null;
    for (i = 0; i < scenes.length; i++) {
      scene = scenes[i];
      if (scene.flow) continue;                    // en flujo no hay pasos: data-step queda sin uso
      var distance = scene.rect.height - vh;      // recorrido durante el que el escenario está fijo
      var progress = distance > 0 ? -scene.rect.top / distance : 1;
      if (progress < 0) progress = 0;
      if (progress > 1) progress = 1;
      var step = Math.min(scene.steps, Math.floor(progress * scene.steps) + 1);
      if (step !== scene.step) {
        scene.step = step;
        scene.el.setAttribute('data-step', String(step));
      }
      scene.el.style.setProperty('--progress', progress.toFixed(4));
    }
    syncNav(navMid, beyondRect);
  }

  /* ---- 5. Nav sobre el momento oscuro ---- */
  // La nav fija pasa a vidrio oscuro mientras el fondo en tinta de "Nosotros vamos más allá…" está debajo de ella:
  // con la escena fija, cuando #obesidad está en el paso 4 y su escenario cubre la línea media de la nav;
  // con la escena en flujo, cuando el bloque .beyond (que lleva el fondo en tinta) la cubre.
  var nav = document.querySelector('[data-nav]');
  var brain = null;
  for (var n = 0; n < scenes.length; n++) if (scenes[n].el.id === 'obesidad') brain = scenes[n];
  var beyondEl = brain ? brain.el.querySelector('.beyond') : null;
  var navDark = false;

  // mid: línea media de la nav; b: caja de .beyond (solo en flujo). Ambas se leen en la fase de lectura de update().
  function syncNav(mid, b) {
    if (!nav || !brain) return;
    var dark;
    if (brain.flow) {
      dark = !!b && b.top <= mid && b.bottom >= mid;
    } else {
      dark = brain.step === brain.steps && brain.rect.top <= mid && brain.rect.bottom >= mid;
    }
    if (dark !== navDark) {
      navDark = dark;
      nav.classList.toggle('glass--dark', dark);
    }
  }

  /* ---- 4. Mapa de fases ---- */
  // Una franja fina al 40 % de la altura de la ventana decide la fase visible: la del bloque [data-phase-block] que la
  // cruza. Los bloques son contiguos (el aire entre fases es padding del bloque), así que dentro del camino siempre hay
  // uno; por encima de la Fase 1 no se marca ninguno (el mapa se ve completo) y tras la Fase 5 se queda la 5.
  var phasemap = document.querySelector('[data-phasemap]');
  var phaseBlocks = document.querySelectorAll('[data-phase-block]');
  if (phasemap && phaseBlocks.length && 'IntersectionObserver' in window) {
    var phaseEls = phasemap.querySelectorAll('[data-phase]');
    var inBand = {};
    var activePhase = -1;
    var lastBlock = phaseBlocks[phaseBlocks.length - 1];
    var setPhase = function (p) {
      if (p === activePhase) return;
      activePhase = p;
      phasemap.classList.toggle('has-active', p > 0);
      for (var i = 0; i < phaseEls.length; i++) {
        var on = parseInt(phaseEls[i].getAttribute('data-phase'), 10) === p;
        phaseEls[i].classList.toggle('is-active', on);
        if (phaseEls[i].tagName === 'A') {
          if (on) phaseEls[i].setAttribute('aria-current', 'step');
          else phaseEls[i].removeAttribute('aria-current');
        }
      }
    };
    var pio = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) inBand[entries[i].target.getAttribute('data-phase-block')] = entries[i].isIntersecting;
      var p = 0;
      for (var k in inBand) if (inBand[k] && +k > p) p = +k;
      if (!p && lastBlock.getBoundingClientRect().bottom < window.innerHeight * 0.4) p = +lastBlock.getAttribute('data-phase-block');
      setPhase(p);
    }, { rootMargin: '-40% 0px -59% 0px' });
    for (var pb = 0; pb < phaseBlocks.length; pb++) pio.observe(phaseBlocks[pb]);
    setPhase(0);
  }

  /* ---- 6. Formulario de dudas (vista previa) ---- */
  // Sin envío real: el navegador valida (sin novalidate, el evento submit solo llega si todo es válido); aquí se cancela
  // el envío, no se manda nada a ningún lado, se conservan los datos y se avisa en línea (role="status").
  // TODO-FORM: conectar el destino de los envíos.
  var askForm = document.querySelector('[data-ask]');
  var askStatus = askForm ? askForm.querySelector('[data-ask-status]') : null;
  if (askForm && askStatus) {
    askForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      askStatus.textContent = '';
      // se vacía y se vuelve a escribir en el siguiente frame para que el lector de pantalla repita el aviso
      window.requestAnimationFrame(function () {
        askStatus.textContent = 'Vista previa: el envío todavía no está activo.';
      });
    });
  }

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(function () {
      scheduled = false;
      update();
    });
  }

  if (scenes.length) {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule(); // la primera lectura se hace en el siguiente frame, después del primer pintado
  }
})();
