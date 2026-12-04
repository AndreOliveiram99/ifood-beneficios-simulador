/* =========================================================================
   MOVIMENTO (v2) — coreografia da direção de arte (Etapa 6a, seção 8b)
   Princípios: o movimento explica (de onde vem o número, o que mudou) e dá
   ritmo editorial; nunca bloqueia a tarefa. Tudo tem versão estática.
   O botão "Pausar animações" desliga GSAP, ScrollTrigger, Lenis, flutuação
   e inclinação do cartão (WCAG 2.2.2 / 2.3.3). Sem CDN, a página funciona igual.
   ========================================================================= */
(function () {
  'use strict';
  var html = document.documentElement;
  var hasGsap = typeof window.gsap !== 'undefined';
  var hasST = hasGsap && typeof window.ScrollTrigger !== 'undefined';
  var lenis = null, ctx = null, mm = null;
  var BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  function money(n) { return BRL.format(n).replace(/ /g, ' '); }

  function on() { return html.dataset.motion === 'on' && hasGsap; }
  if (hasST) gsap.registerPlugin(window.ScrollTrigger);

  /* ---------- Rolagem suave (Lenis) ---------- */
  function lenisRaf(t) { if (lenis) lenis.raf(t * 1000); }
  function startLenis() {
    if (lenis || typeof window.Lenis === 'undefined' || !on()) return;
    lenis = new window.Lenis({ duration: 1.1, smoothWheel: true });
    if (hasST) lenis.on('scroll', window.ScrollTrigger.update);
    gsap.ticker.add(lenisRaf);
    gsap.ticker.lagSmoothing(0);
  }
  function stopLenis() { if (!lenis) return; gsap.ticker.remove(lenisRaf); lenis.destroy(); lenis = null; }

  /* ---------- Hero: título sobe linha a linha, visual entra, sublinhado desenha ---------- */
  function heroIntro() {
    var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero .line-inner', { yPercent: 110, duration: 1.1, stagger: 0.09 })
      .fromTo('.hero .accent', { '--underline': 0 }, { '--underline': 1, duration: 0.8, ease: 'power3.inOut' }, '-=0.5')
      .from('.hero-sub, .hero-form, .hero-proof, .hero .source', { y: 24, opacity: 0, duration: 0.8, stagger: 0.07 }, '-=0.9')
      .from('.media--hero', { clipPath: 'inset(100% 0% 0% 0% round 36px)', duration: 1.3, ease: 'expo.inOut' }, 0.1)
      .from('.media--hero img', { scale: 1.25, duration: 1.6 }, 0.1)
      .from('.card3d--hero', { y: 120, rotate: -12, opacity: 0, duration: 1.2 }, 0.7)
      .from('.hero .chip', { y: 30, scale: 0.85, opacity: 0, duration: 0.8, stagger: 0.12 }, 0.9)
      .from('.supergraphic span', { yPercent: 60, opacity: 0, duration: 1.4 }, 0.3);
  }

  /* Etiquetas flutuam devagar (pausável pelo botão) */
  function floats() {
    gsap.utils.toArray('[data-float]').forEach(function (el, i) {
      gsap.to(el, { y: i % 2 ? 10 : -10, duration: 2.6 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.8 });
    });
  }

  /* Cartão inclina com o ponteiro (só desktop com mouse) */
  var tiltHandler = null;
  function tilt() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var face = document.querySelector('.card3d--hero .card3d-face');
    var hero = document.querySelector('.hero');
    if (!face || !hero) return;
    tiltHandler = function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(face, { rotateY: -22 + x * 26, rotateX: 14 - y * 20, duration: 0.8, ease: 'power3.out', overwrite: 'auto' });
      face.style.setProperty('--shine', (x * 120) + '%');
    };
    hero.addEventListener('pointermove', tiltHandler);
  }
  function untilt() {
    var hero = document.querySelector('.hero');
    if (hero && tiltHandler) hero.removeEventListener('pointermove', tiltHandler);
    tiltHandler = null;
  }

  /* ---------- Scroll ---------- */
  function scrollScenes() {
    if (!hasST) return;

    // Supergráfico e fotos de capa: parallax leve
    gsap.to('.supergraphic span', { xPercent: -12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.utils.toArray('[data-parallax] img').forEach(function (img) {
      gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.closest('section') || img, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // Entradas editoriais
    gsap.utils.toArray('.reveal').forEach(function (el) {
      gsap.from(el, { y: 40, opacity: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    });
    gsap.utils.toArray('.tile > .media, .media--pat').forEach(function (m) {
      gsap.from(m.querySelector('img') || m, { scale: 1.18, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: m, start: 'top 85%', once: true } });
    });
    gsap.utils.toArray('.h1').forEach(function (h) {
      if (h.closest('.simulator')) return;
      gsap.from(h, { y: 50, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
    });

    // Barra dos 3 passos acompanha a rolagem (explica a sequência)
    gsap.fromTo('.steps-progress-bar', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#como-funciona', start: 'top 70%', end: 'bottom 70%', scrub: true } });

    // Números grandes do "Por que"
    gsap.utils.toArray('.stat-value').forEach(function (el) {
      gsap.from(el, { yPercent: 40, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
    });

    // Rodapé: palavra gigante sobe
    gsap.from('.footer-word', { yPercent: 30, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.site-footer', start: 'top 85%', once: true } });

    // CENA DO CUSTO — desktop: seção presa, cada saldo entra e o número soma (scrub).
    // Mobile: sem prender; cada saldo entra ao aparecer e o número soma.
    var items = gsap.utils.toArray('.scene-item');
    var totalEl = document.getElementById('scene-total'), perEl = document.getElementById('scene-per');
    var people = 80, values = items.map(function (i) { return Number(i.dataset.value); });
    function setStep(n) {
      var per = values.slice(0, n).reduce(function (a, b) { return a + b; }, 0);
      totalEl.textContent = money(per * people); perEl.textContent = money(per);
    }
    mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', function () {
      setStep(0);
      // O número soma quando cada cartão chega na metade da entrada: a causa aparece antes do efeito
      var marks = items.map(function (_, i) { return i * 0.9 + 0.5; });
      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.cost-scene', start: 'top top', end: '+=' + (window.innerHeight * 1.6), pin: true, scrub: 0.6,
          onLeave: function () { setStep(values.length); }
        },
        onUpdate: function () {
          var t = tl.time();
          setStep(marks.filter(function (m) { return t >= m; }).length);
        }
      });
      items.forEach(function (it, i) {
        tl.from(it, { yPercent: 70, opacity: 0, rotate: i % 2 ? 8 : -8, duration: 1, ease: 'power2.out' }, i * 0.9);
      });
      tl.to({}, { duration: 0.6 }); // respiro: total final fica na tela antes de soltar
      return function () { setStep(values.length); };
    });
    mm.add('(max-width: 1023.98px)', function () {
      setStep(0);
      items.forEach(function (it, i) {
        gsap.from(it, { y: 60, opacity: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: it, start: 'top 80%', once: true, onEnter: function () { setStep(i + 1); } } });
      });
      return function () { setStep(values.length); };
    });
  }

  var introPlayed = false; // ao reativar no meio da página, a abertura não repete
  function startAll() {
    if (!on()) return;
    ctx = gsap.context(function () {
      if (!introPlayed && window.scrollY < 50) heroIntro();
      introPlayed = true;
      floats(); scrollScenes();
    });
    tilt(); startLenis();
  }
  function stopAll() {
    untilt(); stopLenis();
    if (mm) { mm.revert(); mm = null; }
    if (ctx) { ctx.revert(); ctx = null; }  // devolve todos os elementos ao estado final, estático
    var t = document.getElementById('scene-total'), p = document.getElementById('scene-per');
    if (t) { t.textContent = 'R$ 88.000'; p.textContent = 'R$ 1.100'; }
  }

  /* ---------- API usada pelo simulador ---------- */
  window.Motion = {
    init: startAll,
    refresh: function () { if (hasST && on()) window.ScrollTrigger.refresh(); },
    // Passo novo aparece de baixo (continuidade espacial)
    reveal: function (el) {
      if (!on() || !el) { this.refresh(); return; }
      gsap.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out', clearProps: 'transform,opacity' });
      var cards = el.querySelectorAll('.priority-card, .balance-row');
      if (cards.length) gsap.from(cards, { y: 30, opacity: 0, duration: 0.6, ease: 'expo.out', stagger: 0.05, clearProps: 'transform,opacity' });
      this.refresh();
    },
    stagger: function (els) {
      if (!on() || !els.length) return;
      gsap.fromTo(els, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'expo.out', stagger: 0.05, clearProps: 'transform,opacity' });
    },
    // Número conta até o novo valor; o cartão do resumo dá um "pulo": mostra que o total mudou
    countTo: function (el, from, to, fmt) {
      if (!on()) { el.textContent = fmt(to); return; }
      var o = { v: from };
      gsap.to(o, { v: to, duration: 0.5, ease: 'power3.out', overwrite: true, onUpdate: function () { el.textContent = fmt(Math.round(o.v * 100) / 100); }, onComplete: function () { el.textContent = fmt(to); } });
      if (el.id === 'sum-total') {
        gsap.fromTo('.card3d--mini .card3d-face', { y: -10, rotateZ: 2 }, { y: 0, rotateZ: 6, duration: 0.7, ease: 'elastic.out(1, 0.5)' });
      }
    },
    scrollTo: function (el) {
      if (lenis) lenis.scrollTo(el, { offset: -100 });
      else el.scrollIntoView({ block: 'start' });
    }
  };

  /* ---------- Botão "Pausar animações" ---------- */
  var btn = document.getElementById('motion-toggle');
  function syncButton() {
    var isOn = html.dataset.motion === 'on';
    btn.setAttribute('aria-pressed', String(!isOn)); // pressionado = pausado
    btn.querySelector('.motion-label').textContent = isOn ? 'Pausar animações' : 'Ativar animações';
  }
  if (btn) {
    syncButton();
    btn.addEventListener('click', function () {
      var next = html.dataset.motion === 'on' ? 'off' : 'on';
      html.dataset.motion = next;
      try { localStorage.setItem('motion', next); } catch (e) { /* modo privado */ }
      if (next === 'off') stopAll(); else startAll();
      syncButton();
    });
  }
})();
