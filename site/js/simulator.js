/* =========================================================================
   SIMULADOR — conceito A+B "recomendação editável" (Etapa 3)
   Fluxo: pessoas (hero) → prioridades → configurador pré-preenchido + resumo ao vivo
          → "Receber essa proposta" (não envia nada) ou "Baixar resumo" (sem dados).
   Cálculo: aritmética pura. valor por pessoa = soma dos saldos ligados;
            custo mensal = valor por pessoa × pessoas; taxas = R$ 0 [FATO].
   Nenhuma economia fiscal é calculada (decisão da Etapa 1).
   ========================================================================= */
(function () {
  'use strict';
  var D = window.SIM_DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Inteiro sem centavos (R$ 600); com centavos sempre 2 casas (R$ 550,50)
  var BRL0 = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  var BRL2 = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function money(n) { return (Math.round(n * 100) % 100 === 0 ? BRL0 : BRL2).format(n).replace(/ /g, ' '); }
  function moneySpoken(n) { // para o leitor de tela: "64 mil reais" soa melhor que "R$ 64.000"
    return money(n).replace('R$ ', '') + ' reais';
  }

  /* ---------- Estado ---------- */
  var state = {
    people: 80,
    priorities: [],
    pat: false,
    balances: {} // id -> { on, value, suggested, reasons: [] }
  };
  D.balances.forEach(function (b) { state.balances[b.id] = { on: false, value: b.start, suggested: false, reasons: [], error: '' }; });

  /* ---------- Parse/validação ---------- */
  function parseIntStrict(str) {
    var s = String(str).trim().replace(/\./g, '');
    if (!/^\d+$/.test(s)) return NaN;
    return parseInt(s, 10);
  }
  function parseMoney(str) {
    var s = String(str).trim().replace(/^R\$\s?/, '').replace(/\./g, '').replace(',', '.');
    if (s === '' || !/^\d+(\.\d{1,2})?$/.test(s)) return NaN;
    return parseFloat(s);
  }
  function peopleError(v) {
    if (isNaN(v) || v < D.limits.peopleMin) return 'Informe quantas pessoas vão receber (mínimo 1).';
    if (v > D.limits.peopleMax) return 'Use até 100.000 pessoas nesta simulação.';
    return '';
  }
  function setFieldError(input, errorEl, msg) {
    if (msg) { input.setAttribute('aria-invalid', 'true'); errorEl.textContent = msg; errorEl.hidden = false; }
    else { input.removeAttribute('aria-invalid'); errorEl.textContent = ''; errorEl.hidden = true; }
  }

  /* ---------- Stepper genérico (− / campo / +) ---------- */
  function initStepper(root, onChange) {
    var input = $('.stepper-input', root);
    var min = Number(root.dataset.min || 0), max = Number(root.dataset.max || 1e9), step = Number(root.dataset.step || 1);
    var isMoney = root.hasAttribute('data-money');
    function current() { var v = isMoney ? parseMoney(input.value) : parseIntStrict(input.value); return isNaN(v) ? min : v; }
    function set(v) {
      v = Math.min(max, Math.max(min, v));
      input.value = isMoney ? String(Math.round(v * 100) / 100).replace('.', ',') : String(v);
      onChange(input.value, true);
    }
    $$('.stepper-btn', root).forEach(function (btn) {
      btn.addEventListener('click', function () { set(current() + step * Number(btn.dataset.stepDir)); });
    });
    // ↑/↓ no teclado (2.1.1)
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp') { e.preventDefault(); set(current() + step); }
      if (e.key === 'ArrowDown') { e.preventDefault(); set(current() - step); }
    });
    input.addEventListener('input', function () { onChange(input.value, false); });
  }

  /* ---------- Render: prioridades ---------- */
  // Foto decorativa (aria-hidden): o texto do card já diz tudo
  function media(file, slot, cls) { return window.Media ? window.Media.html(file, slot, cls) : ''; }

  function renderPriorities() {
    var grid = $('#priority-grid');
    grid.innerHTML = D.priorities.map(function (p) {
      return '<label class="priority-card">' +
        '<input type="checkbox" name="prioridade" value="' + p.id + '">' +
        media(p.img, p.slot) +
        '<span class="priority-check" aria-hidden="true">✓</span>' +
        '<span class="priority-body"><span class="priority-title">' + p.title + '</span>' +
        '<span class="priority-desc">' + p.desc + '</span></span>' +
      '</label>';
    }).join('');
    if (window.Media) window.Media.scan(grid);
  }

  /* ---------- Render: seção "Os saldos" (bento: fotos grandes + lista tipográfica) ---------- */
  function addBtn(b, cls) {
    return '<button type="button" class="btn ' + cls + '" data-add-balance="' + b.id + '">Adicionar à simulação<span class="visually-hidden">: ' + b.name + '</span></button>';
  }
  function renderSaldoGrid() {
    var photo = D.balances.filter(function (b) { return b.tile !== 'list'; });
    var list = D.balances.filter(function (b) { return b.tile === 'list'; });
    var grid = $('#saldo-grid');
    grid.innerHTML = photo.map(function (b) {
      return '<li class="tile tile--' + b.tile + ' reveal">' + media(b.img, b.slot) +
        '<div class="tile-body"><h3 class="tile-name">' + b.name + '</h3><p class="tile-desc">' + b.desc + '</p>' +
        (b.rule ? '<p class="rule-note">' + b.rule + '</p>' : '') +
        addBtn(b, 'btn--light btn--sm') + '</div></li>';
    }).join('') +
    '<li class="tile tile--list reveal"><ul>' + list.map(function (b) {
      return '<li><h3 class="tile-name">' + b.name + '</h3><p class="tile-desc">' + b.desc + '</p>' + addBtn(b, 'btn--link') + '</li>';
    }).join('') + '</ul></li>';
    if (window.Media) window.Media.scan(grid);
  }

  /* ---------- Aplica prioridades → sugestões ---------- */
  function applyPriorities(ids) {
    state.priorities = ids.slice();
    D.balances.forEach(function (b) {
      var s = state.balances[b.id];
      s.suggested = false; s.reasons = []; s.on = false; s.value = b.start; s.error = '';
    });
    ids.forEach(function (pid) {
      var p = D.priorities.filter(function (x) { return x.id === pid; })[0];
      p.balances.forEach(function (bid) {
        var s = state.balances[bid];
        s.suggested = true; s.on = true;
        if (s.reasons.indexOf(p.title) === -1) s.reasons.push(p.title);
      });
    });
  }

  /* ---------- Render: linhas de saldo ---------- */
  function rowHTML(b) {
    var s = state.balances[b.id];
    var reason = s.suggested ? '<p class="balance-reason">Por que sugerimos: você marcou <strong>' + s.reasons.join('</strong> e <strong>') + '</strong>.</p>' : '';
    var showPat = state.pat && D.patBalances.indexOf(b.id) !== -1;
    return '<li class="balance-row' + (s.on ? ' is-on' : '') + '" data-balance="' + b.id + '">' +
      '<div class="balance-top">' +
        '<div class="balance-id">' + (b.img ? media(b.img, b.slot, 'balance-thumb') : '') +
          '<div><p class="balance-name" id="bn-' + b.id + '">' + b.name + '</p><p class="balance-desc">' + b.desc + '</p></div></div>' +
        '<label class="switch"><input type="checkbox" role="switch" data-toggle="' + b.id + '"' + (s.on ? ' checked' : '') +
          ' aria-labelledby="bn-' + b.id + '"><span class="switch-track" aria-hidden="true"></span>' +
          '<span class="switch-label" aria-hidden="true">' + (s.on ? 'Incluído' : 'Incluir') + '</span></label>' +
      '</div>' + reason +
      (b.rule ? '<p class="rule-note">' + b.rule + ' <span class="source">(Fonte: ' + b.ruleSource + ')</span></p>' : '') +
      (showPat ? '<p class="rule-note">' + D.patRule + ' <span class="source">(Fonte: iFood Benefícios)</span></p>' : '') +
      '<div class="balance-value">' +
        '<label class="field-label" for="v-' + b.id + '">Valor por pessoa</label>' +
        '<div class="stepper" data-stepper data-money data-min="0" data-max="' + D.limits.valueMax + '" data-step="' + D.limits.valueStep + '">' +
          '<button type="button" class="stepper-btn" data-step-dir="-1" aria-label="Diminuir ' + b.name + ' em 10 reais">−</button>' +
          '<span class="money"><span class="money-prefix" aria-hidden="true">R$</span>' +
          '<input class="stepper-input" id="v-' + b.id + '" type="text" inputmode="decimal" autocomplete="off" value="' + String(s.value).replace('.', ',') + '"' +
            ' aria-describedby="vh-' + b.id + ' ve-' + b.id + '"' + (s.error ? ' aria-invalid="true"' : '') + '></span>' +
          '<button type="button" class="stepper-btn" data-step-dir="1" aria-label="Aumentar ' + b.name + ' em 10 reais">+</button>' +
        '</div>' +
        '<span class="badge badge--illustrative" id="vh-' + b.id + '">' + (s.suggested ? 'Valor ilustrativo' : 'Valor ilustrativo, ajuste') + '</span>' +
        '<p class="field-error" id="ve-' + b.id + '"' + (s.error ? '' : ' hidden') + '>' + s.error + '</p>' +
      '</div>' +
    '</li>';
  }

  function renderBalances() {
    var sug = D.balances.filter(function (b) { return state.balances[b.id].suggested; });
    var oth = D.balances.filter(function (b) { return !state.balances[b.id].suggested; });
    $('#list-suggested').innerHTML = sug.map(rowHTML).join('');
    $('#list-others').innerHTML = oth.map(rowHTML).join('');
    $('#suggested-empty').hidden = sug.length > 0;
    $('#others-count').textContent = oth.length;
    // Sem sugestões ("montar do zero"): já mostra todos
    if (sug.length === 0) { $('#list-others').hidden = false; $('#toggle-others').hidden = true; }
    else { $('#toggle-others').hidden = false; }
    $$('[data-balance] [data-stepper]').forEach(function (st) {
      var id = st.closest('[data-balance]').dataset.balance;
      initStepper(st, function (raw) { onValueInput(id, raw); });
    });
    if (window.Media) window.Media.scan($('#step-config'));
  }

  /* Atualiza só uma linha (sem re-render) para não perder o foco ao digitar */
  function onValueInput(id, raw) {
    var s = state.balances[id];
    var v = parseMoney(raw);
    var input = $('#v-' + id), err = $('#ve-' + id);
    if (isNaN(v) || v < 0) { s.error = 'Use só números. Exemplo: 250.'; }
    else if (v > D.limits.valueMax) { s.error = 'Use até R$ 100.000 por pessoa.'; }
    else { s.error = ''; s.value = v; }
    setFieldError(input, err, s.error);
    updateSummary();
  }

  /* ---------- Resumo ---------- */
  var lastTotals = { per: 0, total: 0 };
  var liveTimer = null;
  function computeTotals() {
    var per = 0, lines = [];
    D.balances.forEach(function (b) {
      var s = state.balances[b.id];
      if (s.on && !s.error && s.value > 0) { per += s.value; lines.push({ name: b.name, value: s.value }); }
    });
    var peopleOk = !peopleError(state.people);
    return { per: per, total: peopleOk ? per * state.people : 0, lines: lines, peopleOk: peopleOk };
  }
  function updateSummary() {
    var t = computeTotals();
    var empty = t.lines.length === 0;
    animateNumber($('#sum-per-person'), lastTotals.per, t.per);
    animateNumber($('#sum-total'), lastTotals.total, t.total);
    $('#bar-total').textContent = money(t.total);
    $('#bar-per-person').textContent = money(t.per);
    $('#sum-lines').innerHTML = t.lines.map(function (l) { return '<li><span>' + l.name + '</span><span>' + money(l.value) + '</span></li>'; }).join('');
    $('#sum-empty').hidden = !empty;
    $('#open-proposal').disabled = empty || !t.peopleOk;
    $('#pat-box').hidden = !state.pat;
    lastTotals = { per: t.per, total: t.total };
    // 4.1.3: anuncia só quando a pessoa para (evita falar a cada tecla)
    clearTimeout(liveTimer);
    liveTimer = setTimeout(function () {
      $('#sum-live').textContent = empty ? 'Nenhum saldo incluído.' :
        'Custo mensal da empresa: ' + moneySpoken(t.total) + '. Cada pessoa recebe ' + moneySpoken(t.per) + '.';
    }, 600);
    renderPrint(t);
  }
  function animateNumber(el, from, to) {
    if (window.Motion && window.Motion.countTo && from !== to) {
      window.Motion.countTo(el, from, to, money);
    } else { el.textContent = money(to); }
  }

  /* ---------- Plano em texto (proposta e confirmação) ---------- */
  function planHTML() {
    var t = computeTotals();
    return '<strong>' + state.people + ' pessoas</strong>' +
      (state.pat ? ' · empresa PAT' : '') +
      '<ul>' + t.lines.map(function (l) { return '<li>' + l.name + ': ' + money(l.value) + ' por pessoa</li>'; }).join('') + '</ul>' +
      '<p><strong>' + money(t.total) + ' por mês</strong> · taxas R$ 0 · valores ilustrativos</p>';
  }

  /* ---------- Resumo para PDF (D5) ---------- */
  function renderPrint(t) {
    var today = new Date().toLocaleDateString('pt-BR');
    $('#print-summary').innerHTML =
      '<h1>Simulação de benefícios</h1>' +
      '<p>iFood Benefícios · projeto conceitual de portfólio · ' + today + '</p>' +
      '<p class="warn">Simulação ilustrativa, não é proposta oficial. Projeto conceitual, não afiliado ao iFood.</p>' +
      '<p><strong>Pessoas:</strong> ' + state.people + (state.pat ? ' · Empresa no PAT' : '') + '</p>' +
      '<table><thead><tr><th>Saldo</th><th class="num">Por pessoa/mês</th><th class="num">Total/mês</th></tr></thead><tbody>' +
      t.lines.map(function (l) { return '<tr><td>' + l.name + '</td><td class="num">' + money(l.value) + '</td><td class="num">' + money(l.value * state.people) + '</td></tr>'; }).join('') +
      '<tr class="total"><td>Total</td><td class="num">' + money(t.per) + '</td><td class="num">' + money(t.total) + '</td></tr></tbody></table>' +
      '<p>Taxas de adesão e administração: R$ 0 (fonte: beneficios.ifood.com.br, 03/12/2026).</p>' +
      '<p>Taxa zero não é custo zero: a empresa paga os créditos que o time recebe.</p>' +
      (state.pat ? '<p>PAT: pode haver incentivo fiscal. Este resumo não calcula esse valor. Ver Lei 14.442/2022.</p>' : '');
  }

  /* ---------- Navegação entre passos ---------- */
  function focusEl(el) { if (el) { el.focus({ preventScroll: true }); } }
  function scrollToEl(el) {
    if (window.Motion && window.Motion.scrollTo) window.Motion.scrollTo(el);
    else el.scrollIntoView({ block: 'start' });
  }
  function showPriorities() {
    var sim = $('#simulador');
    sim.hidden = false;
    $('#step-prioridades').hidden = false;
    $('#step-config').hidden = true;
    $('#summary-bar').hidden = true;
    if (window.Motion) window.Motion.reveal($('#step-prioridades'));
    scrollToEl(sim);
    focusEl($('#prio-title')); // 2.4.3: foco vai ao título do passo
  }
  function showConfig() {
    $('#step-prioridades').hidden = true;
    $('#step-config').hidden = false;
    $('#summary-bar').hidden = false;
    $('#config-pessoas').value = state.people;
    $('#config-pessoas-label').textContent = state.people;
    renderBalances();
    updateSummary();
    if (window.Motion) window.Motion.reveal($('#step-config'));
    scrollToEl($('#simulador'));
    focusEl($('#config-title'));
  }

  /* ---------- Bottom sheet (mobile) ---------- */
  var sheetOpener = null;
  function openSheet() {
    sheetOpener = document.activeElement;
    $('#summary').classList.add('is-open');
    $('#sheet-backdrop').hidden = false;
    $('#open-summary').setAttribute('aria-expanded', 'true');
    focusEl($('#summary-title').setAttribute('tabindex', '-1') || $('#summary-title'));
  }
  function closeSheet() {
    if (!$('#summary').classList.contains('is-open')) return;
    $('#summary').classList.remove('is-open');
    $('#sheet-backdrop').hidden = true;
    $('#open-summary').setAttribute('aria-expanded', 'false');
    focusEl(sheetOpener || $('#open-summary'));
  }

  /* ---------- Proposta (dialog) ---------- */
  var proposalOpener = null;
  function openProposal() {
    proposalOpener = document.activeElement;
    closeSheet();
    $('#proposal-plan').innerHTML = planHTML();
    $('#proposal-form-view').hidden = false;
    $('#proposal-done-view').hidden = true;
    var dlg = $('#proposal');
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    focusEl($('#proposal-title'));
  }
  function closeProposal(restart) {
    var dlg = $('#proposal');
    if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
    if (restart) { window.scrollTo(0, 0); focusEl($('#hero-pessoas')); }
    else focusEl(proposalOpener);
  }
  var validators = {
    nome: function (v) { return v.trim() ? '' : 'Preencha seu nome.'; },
    email: function (v) { return !v.trim() ? 'Preencha seu e-mail corporativo.' : (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Digite um e-mail válido, como nome@empresa.com.br.'); },
    tel: function (v) { var d = v.replace(/\D/g, ''); return !d ? 'Preencha seu WhatsApp com DDD.' : (d.length >= 10 && d.length <= 11 ? '' : 'Inclua o DDD. Exemplo: 11 91234-5678.'); },
    empresa: function (v) { return v.trim() ? '' : 'Preencha o nome da empresa.'; }
  };
  function validateField(input) {
    var msg = validators[input.name](input.value);
    setFieldError(input, $('#' + input.id + '-error'), msg);
    return msg;
  }

  /* ---------- Eventos ---------- */
  function bind() {
    // Hero: pessoas
    initStepper($('.hero [data-stepper]'), function (raw) {
      var v = parseIntStrict(raw);
      setFieldError($('#hero-pessoas'), $('#hero-pessoas-error'), '');
      if (!peopleError(v)) state.people = v;
    });
    $('#form-pessoas').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = parseIntStrict($('#hero-pessoas').value);
      var msg = peopleError(v);
      setFieldError($('#hero-pessoas'), $('#hero-pessoas-error'), msg);
      if (msg) { focusEl($('#hero-pessoas')); return; }
      state.people = v;
      showPriorities();
    });
    // CTAs "Montar meu benefício" focam o campo do hero
    $$('.js-start').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo(0, 0); focusEl($('#hero-pessoas')); });
    });

    // Prioridades
    $('#step-prioridades').addEventListener('submit', function (e) {
      e.preventDefault();
      var ids = $$('input[name="prioridade"]:checked').map(function (i) { return i.value; });
      var err = $('#prio-error');
      if (!ids.length) { err.hidden = false; focusEl($('input[name="prioridade"]')); return; }
      err.hidden = true;
      applyPriorities(ids);
      showConfig();
    });
    $('#priority-grid').addEventListener('change', function () { $('#prio-error').hidden = true; });
    $('#prio-back').addEventListener('click', function () { window.scrollTo(0, 0); focusEl($('#hero-pessoas')); });
    $('#prio-scratch').addEventListener('click', function () { applyPriorities([]); showConfig(); });

    // Configurador: pessoas
    initStepper($('.config-head [data-stepper]'), function (raw) {
      var v = parseIntStrict(raw);
      var msg = peopleError(v);
      setFieldError($('#config-pessoas'), $('#config-pessoas-error'), msg);
      if (!msg) { state.people = v; $('#config-pessoas-label').textContent = v; $('#hero-pessoas').value = v; }
      updateSummary();
    });

    // PAT
    $('#pat-switch').addEventListener('change', function (e) {
      state.pat = e.target.checked; // 3.2.2: só atualiza notas, não muda de contexto
      var active = document.activeElement && document.activeElement.id;
      renderBalances(); updateSummary();
      if (active) focusEl(document.getElementById(active));
    });

    // Liga/desliga saldo (delegação)
    $('#step-config').addEventListener('change', function (e) {
      var id = e.target.dataset && e.target.dataset.toggle;
      if (!id) return;
      state.balances[id].on = e.target.checked;
      var row = e.target.closest('.balance-row');
      row.classList.toggle('is-on', e.target.checked);
      $('.switch-label', row).textContent = e.target.checked ? 'Incluído' : 'Incluir';
      if (window.Motion) window.Motion.reveal($('.balance-value', row));
      updateSummary();
    });

    // Ver mais saldos
    $('#toggle-others').addEventListener('click', function () {
      var list = $('#list-others'), open = list.hidden;
      list.hidden = !open;
      this.setAttribute('aria-expanded', String(open));
      this.firstChild.textContent = open ? 'Ocultar ' : 'Ver mais ';
      if (open && window.Motion) window.Motion.stagger($$('.balance-row', list));
    });

    // "Adicionar à simulação" (seção Saldos)
    $('#saldo-grid').addEventListener('click', function (e) {
      var btn = e.target.closest('[data-add-balance]');
      if (!btn) return;
      var id = btn.dataset.addBalance;
      if ($('#step-config').hidden) { applyPriorities([]); }
      state.balances[id].on = true;
      showConfig();
      $('#list-others').hidden = false;
      $('#toggle-others').setAttribute('aria-expanded', 'true');
      var input = $('#v-' + id);
      if (input) { input.closest('.balance-row').scrollIntoView({ block: 'center' }); focusEl(input); }
    });

    // Resumo / bottom sheet
    $('#open-summary').addEventListener('click', openSheet);
    $('#summary-close').addEventListener('click', closeSheet);
    $('#sheet-backdrop').addEventListener('click', closeSheet);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });

    // Baixar resumo (sem dados)
    $('#download-summary').addEventListener('click', function () { window.print(); });
    $('#done-download').addEventListener('click', function () { window.print(); });

    // Proposta
    $('#open-proposal').addEventListener('click', openProposal);
    $$('[data-close-proposal]').forEach(function (b) {
      b.addEventListener('click', function () { closeProposal(b.hasAttribute('data-restart')); });
    });
    $('#proposal').addEventListener('cancel', function () { setTimeout(function () { focusEl(proposalOpener); }, 0); });
    $$('#proposal-form .input').forEach(function (i) {
      i.addEventListener('blur', function () { if (i.value) validateField(i); });
      i.addEventListener('input', function () { if (i.getAttribute('aria-invalid')) validateField(i); });
    });
    $('#proposal-form').addEventListener('submit', function (e) {
      e.preventDefault(); // NADA é enviado: sem action, sem fetch (regra do projeto)
      var firstBad = null;
      $$('#proposal-form .input').forEach(function (i) { if (validateField(i) && !firstBad) firstBad = i; });
      if (firstBad) { focusEl(firstBad); return; }
      $('#done-plan').innerHTML = planHTML();
      $('#proposal-form-view').hidden = true;
      $('#proposal-done-view').hidden = false;
      e.target.reset();
      focusEl($('#done-title'));
    });
  }

  /* ---------- Início ---------- */
  renderPriorities();
  renderSaldoGrid();
  bind();
  if (window.Motion) window.Motion.init();

  // Exposto só para teste manual no console
  window.__sim = { state: state, totals: computeTotals };
})();
