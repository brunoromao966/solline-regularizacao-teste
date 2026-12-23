/* Solline Arquitetura — LP v3 Master (2026): Espelhamento ?foco= + Aplicativo Modal Persistente + Simulador Mobile-First + Scroll Reveal 60fps */
(function () {
  'use strict';

  var WA_PHONE = '5579998664763';

  var FOCO_CONTENT = {
    'regularizacao': {
      eyebrow: 'REGULARIZAÇÃO DE IMÓVEIS · RESIDENCIAL E COMERCIAL',
      titleHtml: 'Seu imóvel em Sergipe só é realmente seu quando está <span class="accent">regularizado no cartório</span>',
      subtitle: 'Do projeto legal ao Habite-se, Receita Federal e averbação no cartório, conduzido de ponta a ponta por arquitetos especialistas.',
      highlightKey: 'vender'
    },
    'habite-se': {
      eyebrow: 'HABITE-SE, RECEITA FEDERAL E AVERBAÇÃO · RESIDENCIAL E COMERCIAL',
      titleHtml: 'Obtenha o <span class="accent">Habite-se e a averbação</span> do seu imóvel em Sergipe',
      subtitle: 'Construiu ou ampliou imóvel residencial ou comercial? Nossos arquitetos preparam o projeto legal, analisam possíveis reduções legais na Receita Federal e organizam tudo até a averbação no cartório.',
      highlightKey: 'habite-se'
    },
    'alvara': {
      eyebrow: 'ALVARÁ DE CONSTRUÇÃO E AMPLIAÇÃO · RESIDENCIAL E COMERCIAL',
      titleHtml: 'Emita o <span class="accent">Alvará de Construção ou Ampliação</span> da sua obra em Sergipe',
      subtitle: 'Vai construir, ampliar ou já iniciou a obra sem licença? Nossos arquitetos analisam as normas do município e preparam projeto legal, RRT e documentação para evitar embargo e multas.',
      highlightKey: 'alvara'
    },
    'desmembramento': {
      eyebrow: 'DESMEMBRAMENTO E UNIFICAÇÃO DE TERRENOS',
      titleHtml: 'Desmembre ou unifique seu terreno em Sergipe <span class="accent">da prefeitura ao cartório</span>',
      subtitle: 'Quer dividir um terreno em matrículas independentes ou unir lotes vizinhos? Nossos arquitetos especialistas analisam a viabilidade municipal e preparam toda a documentação técnica até as novas matrículas.',
      highlightKey: 'desmembramento'
    },
    'condominio': {
      eyebrow: 'INSTITUIÇÃO DE CONDOMÍNIO · MATRÍCULAS INDIVIDUAIS',
      titleHtml: 'Mais de uma casa ou unidade no mesmo terreno? <span class="accent">Individualize as matrículas</span> em Sergipe',
      subtitle: 'Tem duas ou mais casas, apartamentos ou salas comerciais no mesmo terreno e precisa registrar cada unidade separadamente? Elaboramos plantas, memoriais e quadros da ABNT NBR 12721 para abertura das matrículas individuais.',
      highlightKey: 'condominio'
    }
  };

  var INSIGHTS = {
    proprio: 'Ótimo ponto de partida. Com a matrícula em seu nome, na reunião online sem custo já mapeamos as etapas na prefeitura, Receita Federal e cartório e montamos seu plano de ação.',
    terceiro: 'Entendido. Na reunião online sem custo analisamos a titularidade junto com a parte técnica para indicar o caminho mais seguro para regularizar seu imóvel.',
    posse: 'Fique tranquilo. Mesmo tendo apenas contrato, recibo ou IPTU, na reunião online sem custo mapeamos a origem do imóvel e mostramos com clareza qual é o caminho possível.',
    habitese: 'Excelente avanço. Com o Habite-se em mãos, na reunião online já analisamos tecnicamente a regularização fiscal na Receita Federal (CNO, SERO e CND) e o fechamento da averbação no cartório.',
    duvida: 'Sem problema. Muita gente confunde escritura com matrícula. Na reunião online sem custo nossos arquitetos identificam exatamente o que você já tem e qual o próximo passo.'
  };

  var SIM_DATA = {
    '1': {
      badge: 'FASE 01 · 1ª ETAPA',
      status: 'Reunião de diagnóstico e roteiro sem custo',
      listTitle: 'O QUE ACONTECE NESTA FASE',
      items: [
        'Reunião online de 15 a 20 min por vídeo',
        'Mapeamento real da documentação do imóvel',
        'Proposta da 1ª e 2ª etapa',
        'Reunião de diagnóstico sem custo'
      ],
      caption: 'Descubra exatamente o caminho para regularizar seu imóvel em uma conversa direta com um arquiteto especialista.',
      ctaLabel: 'Iniciar pré-diagnóstico',
      modalPreset: 'default',
      fillScale: 0.12
    },
    '2': {
      badge: 'FASE 02 · 1ª ETAPA',
      status: 'Levantamento Arquitetônico + Projeto Legal',
      listTitle: 'EXECUÇÃO DO PROJETO LEGAL',
      items: [
        'Levantamento arquitetônico presencial',
        'Levantamento documental completo',
        'Plantas baixas e memorial descritivo',
        'Emissão da RRT (Registro de Responsabilidade Técnica)'
      ],
      caption: 'Não tem planta do seu imóvel? Nossa equipe faz a medição completa presencialmente e desenha o projeto do zero.',
      ctaLabel: 'Analisar meu imóvel',
      modalPreset: 'habite-se',
      fillScale: 0.42
    },
    '3': {
      badge: 'FASE 03 · FIM DA 1ª ETAPA',
      status: 'Pasta completa pronta para protocolo',
      listTitle: 'ENTREGA DO PROJETO PARA O HABITE-SE',
      items: [
        'Projeto arquitetônico pronto para aprovação municipal',
        'Pasta técnica conferida item por item',
        'Documentação organizada para a sua prefeitura',
        'Tudo pronto só para você protocolar'
      ],
      caption: 'Reduza atrasos e retrabalho na prefeitura: receba a pasta conferida com rigor técnico para o Habite-se.',
      ctaLabel: 'Ver o que meu imóvel precisa',
      modalPreset: 'habite-se',
      fillScale: 0.72
    },
    '4': {
      badge: 'FASE 04 · 2ª ETAPA (PÓS-HABITE-SE)',
      status: 'Receita Federal (CND) + Averbação',
      listTitle: 'FINALIZAÇÃO FISCAL E CARTÓRIO',
      items: [
        'Processo completo: CNO → SERO → DCTFWeb → CND',
        'Análise de redução legal de INSS (obras +5 anos, casas até 70 m² e fatores)',
        'Organização dos documentos para o cartório',
        'Averbação do imóvel na matrícula oficial'
      ],
      caption: 'Descubra se sua obra se enquadra em redução ou isenção legal de INSS antes de averbar no cartório.',
      ctaLabel: 'Avaliar meu caso agora',
      modalPreset: 'fiscal',
      fillScale: 1
    }
  };

  var params = new URLSearchParams(location.search);
  var rawFoco = (params.get('foco') || '').toLowerCase().trim();
  var activeFoco = FOCO_CONTENT[rawFoco] ? rawFoco : 'regularizacao';

  function pushEvent(name, payload) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: name, foco_url: activeFoco }, payload || {}));
  }

  // 1. Espelhamento Dinamico por URL (?foco=)
  function applyFocoMirror() {
    var cfg = FOCO_CONTENT[activeFoco];
    if (!cfg) return;
    var elEyebrow = document.querySelector('[data-foco-eyebrow]');
    var elTitle = document.querySelector('[data-foco-title]');
    var elSub = document.querySelector('[data-foco-subtitle]');
    if (elEyebrow) elEyebrow.textContent = cfg.eyebrow;
    if (elTitle) elTitle.innerHTML = cfg.titleHtml;
    if (elSub) elSub.textContent = cfg.subtitle;

    if (rawFoco && cfg.highlightKey) {
      var targetCard = document.querySelector('[data-step1-opt][data-key="' + cfg.highlightKey + '"]');
      if (targetCard) targetCard.classList.add('is-highlighted');
    }
  }

  // 2. Estado Persistente em Memoria JS do Aplicativo Modal (100% LGPD zero-storage antes do aceite!)
  var state = {
    screen: 'step1',
    pct: 25,
    history: [],
    situacaoKey: '',
    situacaoLabel: '',
    objetivoLabel: '',
    contactId: 'contato-15',
    feedbackAfterStep1: '',
    cidade: '',
    registroKey: '',
    registroLabel: '',
    started: false,
    completed: false
  };

  var modalEl = document.querySelector('[data-app-modal]');
  var dialogEl = document.querySelector('[data-app-dialog]');
  var lastTriggerEl = null;

  var stepLabelEl = document.querySelector('[data-app-step-label]');
  var percentEl = document.querySelector('[data-app-percent]');
  var progressBarEl = document.querySelector('[data-app-progressbar]');
  var progressFillEl = document.querySelector('[data-app-progress-fill]');
  var backBtn = document.querySelector('[data-app-back]');
  var titleEl = document.querySelector('[data-app-title]');
  var subtitleEl = document.querySelector('[data-app-subtitle]');
  var feedbackBox = document.querySelector('[data-app-feedback]');
  var feedbackText = document.querySelector('[data-app-feedback-text]');
  var footerAltEl = document.querySelector('[data-app-footer-alt]');
  var screens = document.querySelectorAll('[data-screen]');
  var stepperSegs = document.querySelectorAll('[data-seg]');
  var otherCityBox = document.querySelector('[data-other-city-box]');
  var otherCityInput = document.querySelector('#other-city-input');
  var waCtaEl = document.querySelector('[data-app-wa-cta]');

  var stickyBar = document.querySelector('[data-sticky-bar]');
  var stickyAnchor = document.querySelector('[data-sticky-anchor]');
  var stickyWa = document.querySelector('[data-sticky-wa]');
  var floatDock = document.querySelector('[data-float-dock]');

  var dynHeaderLabel = document.querySelector('[data-dynamic-cta-label]');
  var dynHeaderShort = document.querySelector('[data-dynamic-cta-short]');
  var dynHeroCta = document.querySelector('[data-dynamic-hero-cta]');
  var dynFinalCard = document.querySelector('[data-dynamic-final-card]');
  var dynFinalBadge = document.querySelector('[data-dynamic-final-badge]');
  var dynFinalCta = document.querySelector('[data-dynamic-final-cta]');
  var dynFinalDesc = document.querySelector('[data-dynamic-final-desc]');
  var dynFinalAction = document.querySelector('[data-dynamic-final-action]');
  var dockLabel = document.querySelector('[data-dock-label]');
  var stickyLabel = document.querySelector('[data-sticky-label]');

  function syncResumeLabels() {
    if (!state.started) return;
    var dockDiagBtn = floatDock ? floatDock.querySelector('.float-dock__diag') : null;
    if (state.completed) {
      if (dynHeaderLabel) dynHeaderLabel.textContent = 'Ver Meu Resumo (100%)';
      if (dynHeaderShort) dynHeaderShort.textContent = 'Resumo 100%';
      if (dynHeroCta) dynHeroCta.textContent = 'Ver Meu Pré-Diagnóstico Pronto (100%)';
      if (dynFinalBadge) dynFinalBadge.textContent = 'RESUMO PRONTO · 100% CONCLUÍDO';
      if (dynFinalCta) dynFinalCta.textContent = 'Seu Pré-Diagnóstico está pronto';
      if (dynFinalDesc) dynFinalDesc.textContent = 'O resumo do seu imóvel já está montado. Falta só 1 toque para enviar aos nossos arquitetos e agendar sua reunião sem custo.';
      if (dynFinalAction) dynFinalAction.textContent = 'Enviar meu resumo agora';
      if (dynFinalCard) dynFinalCard.classList.add('is-progress-pulse');
      if (dockLabel) dockLabel.textContent = 'Resumo Pronto (100%)';
      if (stickyLabel) stickyLabel.textContent = 'Ver Resumo Pronto (100%)';
      if (stickyWa) stickyWa.classList.add('is-progress-pulse');
      if (dockDiagBtn) dockDiagBtn.classList.add('is-progress-pulse');
    } else if (state.pct > 25) {
      var pctText = state.pct + '%';
      if (dynHeaderLabel) dynHeaderLabel.textContent = 'Continuar (' + pctText + ')';
      if (dynHeaderShort) dynHeaderShort.textContent = 'Continuar ' + pctText;
      if (dynHeroCta) dynHeroCta.textContent = 'Continuar Pré-Diagnóstico (' + pctText + ')';
      if (dynFinalBadge) dynFinalBadge.textContent = 'PROGRESSO SALVO · QUASE LÁ';
      if (dynFinalCta) dynFinalCta.textContent = 'Conclua seu Pré-Diagnóstico (' + pctText + ')';
      if (dynFinalDesc) dynFinalDesc.textContent = 'Você já passou da metade. Finalize em 10 segundos e agende sua reunião online de diagnóstico sem custo.';
      if (dynFinalAction) dynFinalAction.textContent = 'Continuar de onde parei';
      if (dynFinalCard) dynFinalCard.classList.add('is-progress-pulse');
      if (dockLabel) dockLabel.textContent = 'Continuar (' + pctText + ')';
      if (stickyLabel) stickyLabel.textContent = 'Continuar Pré-Diagnóstico (' + pctText + ')';
      if (stickyAnchor) stickyAnchor.classList.add('is-progress-pulse');
      if (dockDiagBtn) dockDiagBtn.classList.add('is-progress-pulse');
    }
  }

  function openModal(mode, triggerEl) {
    if (!modalEl) return;
    lastTriggerEl = triggerEl || document.activeElement;

    if (mode && mode !== 'default' && mode !== 'resume') {
      var matchingOpt = document.querySelector('[data-step1-opt][data-key="' + mode + '"]');
      if (matchingOpt) {
        state.history = ['step1'];
        selectStep1(matchingOpt, true);
      }
    }

    modalEl.hidden = false;
    document.body.classList.add('modal-open');
    var appCardScroll = modalEl.querySelector('.app-card');
    if (appCardScroll) appCardScroll.scrollTop = 0;

    var closeBtn = modalEl.querySelector('.app-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    document.body.classList.remove('modal-open');
    syncResumeLabels();
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll('[data-open-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mode = btn.getAttribute('data-open-modal') || 'default';
      openModal(mode, btn);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && modalEl && !modalEl.hidden) {
      closeModal();
    }
  });

  function buildWhatsAppUrl() {
    var situacaoFull = state.objetivoLabel
      ? state.situacaoLabel + ' (Objetivo: ' + state.objetivoLabel + ')'
      : state.situacaoLabel;
    var msg =
      'Olá! Fiz o pré-diagnóstico no site e quero agendar a reunião online de diagnóstico do meu imóvel.\n\n' +
      '- Situação: ' + situacaoFull + '\n' +
      '- Cidade: ' + state.cidade + '\n' +
      '- Documentação atual: ' + state.registroLabel;
    return 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(msg);
  }

  function updateStepper(activeIndex) {
    stepperSegs.forEach(function (seg) {
      var n = parseInt(seg.getAttribute('data-seg'), 10);
      seg.classList.remove('is-active', 'is-done');
      if (activeIndex === 4 || n < activeIndex) {
        seg.classList.add('is-done');
      } else if (n === activeIndex) {
        seg.classList.add('is-active');
      }
    });
  }

  function setProgress(pct, label, segIndex) {
    state.pct = pct;
    if (stepLabelEl) stepLabelEl.textContent = label;
    if (percentEl) percentEl.textContent = pct + '%';
    if (progressBarEl) progressBarEl.setAttribute('aria-valuenow', String(pct));
    if (progressFillEl) progressFillEl.style.transform = 'scaleX(' + (pct / 100) + ')';
    updateStepper(segIndex);
    syncResumeLabels();
  }

  function showFeedback(text) {
    if (!feedbackBox || !feedbackText) return;
    if (text) {
      feedbackText.textContent = text;
      feedbackBox.hidden = false;
    } else {
      feedbackBox.hidden = true;
    }
  }

  function showScreen(name, recordHistory) {
    if (recordHistory && state.screen !== name) {
      state.history.push(state.screen);
    }
    state.screen = name;

    screens.forEach(function (sc) {
      var isTarget = sc.getAttribute('data-screen') === name;
      sc.hidden = !isTarget;
      sc.classList.remove('is-entering');
      if (isTarget) {
        void sc.offsetWidth;
        sc.classList.add('is-entering');
      }
    });

    var appCardScroll = modalEl ? modalEl.querySelector('.app-card') : null;
    if (appCardScroll) appCardScroll.scrollTop = 0;

    if (backBtn) backBtn.hidden = (name === 'step1' || name === 'summary');
    if (footerAltEl) footerAltEl.hidden = (name === 'summary');

    if (name === 'step1') {
      setProgress(25, 'PASSO 1 DE 3 · TOQUE NA SUA SITUAÇÃO', 1);
      if (titleEl) titleEl.textContent = 'O que seu imóvel precisa para ficar 100% regularizado?';
      if (subtitleEl) subtitleEl.hidden = false;
      showFeedback('');
    } else if (name === 'step1b') {
      setProgress(38, 'PASSO 1 DE 3 · OBJETIVO PRINCIPAL', 1);
      if (titleEl) titleEl.textContent = 'Qual é o seu principal objetivo?';
      if (subtitleEl) subtitleEl.hidden = true;
      showFeedback(state.feedbackAfterStep1);
    } else if (name === 'step2') {
      setProgress(55, 'PASSO 2 DE 3 · CIDADE DO IMÓVEL', 2);
      if (titleEl) titleEl.textContent = 'Onde fica seu imóvel?';
      if (subtitleEl) subtitleEl.hidden = true;
      showFeedback(state.feedbackAfterStep1);
    } else if (name === 'step3') {
      setProgress(80, 'PASSO 3 DE 3 · ÚLTIMO TOQUE', 3);
      if (titleEl) titleEl.textContent = 'Documentação atual';
      if (subtitleEl) subtitleEl.hidden = true;
      var cityFeedback = state.cidade === 'Outra cidade (SE ou região)'
        ? 'Atendemos todo o estado de Sergipe e região! Último toque para montar o pré-diagnóstico do seu imóvel:'
        : 'Atendemos ' + state.cidade + '! Último toque para montar o pré-diagnóstico do seu imóvel:';
      showFeedback(cityFeedback);
    } else if (name === 'summary') {
      setProgress(100, 'PRÉ-DIAGNÓSTICO CONCLUÍDO', 4);
      if (titleEl) titleEl.textContent = 'Resumo pronto para nossos arquitetos';
      if (subtitleEl) subtitleEl.hidden = true;
      showFeedback('');
      renderSummary();
    }
  }

  function renderSummary() {
    var situacaoFull = state.objetivoLabel
      ? state.situacaoLabel + ' — ' + state.objetivoLabel
      : state.situacaoLabel;
    var elSit = document.querySelector('[data-sum-situacao]');
    var elCid = document.querySelector('[data-sum-cidade]');
    var elReg = document.querySelector('[data-sum-registro]');
    var elIns = document.querySelector('[data-sum-insight]');

    if (elSit) elSit.textContent = situacaoFull;
    if (elCid) elCid.textContent = state.cidade;
    if (elReg) elReg.textContent = state.registroLabel;
    if (elIns) elIns.textContent = INSIGHTS[state.registroKey] || INSIGHTS.duvida;

    var waUrl = buildWhatsAppUrl();
    if (waCtaEl) {
      waCtaEl.href = waUrl;
      waCtaEl.setAttribute('data-contact-id', state.contactId);
      waCtaEl.classList.remove('is-final-pulse');
      window.setTimeout(function () {
        if (state.screen === 'summary') waCtaEl.classList.add('is-final-pulse');
      }, 1100);
    }
    if (stickyWa && stickyAnchor) {
      stickyWa.href = waUrl;
      stickyAnchor.hidden = true;
      stickyWa.hidden = false;
    }

    state.completed = true;
    syncResumeLabels();
    pushEvent('reg_filtro_concluido', {
      situacao: situacaoFull,
      cidade: state.cidade,
      documento: state.registroLabel,
      contact_id: state.contactId
    });
  }

  function selectStep1(btn, instant) {
    document.querySelectorAll('[data-step1-opt]').forEach(function (el) {
      el.classList.remove('is-selected');
    });
    btn.classList.add('is-selected');

    state.started = true;
    state.completed = false;
    state.situacaoKey = btn.getAttribute('data-key') || '';
    state.situacaoLabel = btn.getAttribute('data-label') || '';
    state.objetivoLabel = '';
    state.contactId = btn.getAttribute('data-contact-id') || 'contato-15';
    state.feedbackAfterStep1 = btn.getAttribute('data-feedback') || '';

    pushEvent('reg_filtro_passo_1', {
      situacao: state.situacaoLabel,
      origem_passo1: instant ? 'atalho_pagina' : 'app_modal'
    });

    var branch = btn.getAttribute('data-branch');
    var delay = instant ? 0 : 145;
    window.setTimeout(function () {
      showScreen(branch === 'step1b' ? 'step1b' : 'step2', true);
    }, delay);
  }

  document.querySelectorAll('[data-step1-opt]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectStep1(btn, false);
    });
  });

  document.querySelectorAll('[data-step1b-opt]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-step1b-opt]').forEach(function (el) {
        el.classList.remove('is-selected');
      });
      btn.classList.add('is-selected');
      state.objetivoLabel = btn.getAttribute('data-label') || '';
      state.feedbackAfterStep1 = 'Perfeito, já anotamos o seu objetivo. Em qual cidade fica o seu imóvel?';
      window.setTimeout(function () {
        showScreen('step2', true);
      }, 140);
    });
  });

  function chooseCity(cityName) {
    state.cidade = cityName;
    pushEvent('reg_filtro_passo_2', {
      situacao: state.situacaoLabel,
      cidade: state.cidade
    });
    window.setTimeout(function () {
      showScreen('step3', true);
    }, 135);
  }

  document.querySelectorAll('[data-city-opt]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.city-pill').forEach(function (el) { el.classList.remove('is-selected'); });
      btn.classList.add('is-selected');
      if (otherCityBox) otherCityBox.hidden = true;
      chooseCity(btn.getAttribute('data-city-opt'));
    });
  });

  var otherCityBtn = document.querySelector('[data-city-other]');
  var otherCityGo = document.querySelector('[data-other-city-go]');
  if (otherCityBtn && otherCityBox) {
    otherCityBtn.addEventListener('click', function () {
      document.querySelectorAll('.city-pill').forEach(function (el) { el.classList.remove('is-selected'); });
      otherCityBtn.classList.add('is-selected');
      otherCityBox.hidden = false;
      if (otherCityInput) otherCityInput.focus();
    });
  }
  if (otherCityGo) {
    otherCityGo.addEventListener('click', function () {
      var typed = otherCityInput ? otherCityInput.value.trim() : '';
      chooseCity(typed || 'Outra cidade (SE ou região)');
    });
  }
  if (otherCityInput) {
    otherCityInput.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        ev.preventDefault();
        var typed = otherCityInput.value.trim();
        chooseCity(typed || 'Outra cidade (SE ou região)');
      }
    });
  }

  document.querySelectorAll('[data-step3-opt]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-step3-opt]').forEach(function (el) { el.classList.remove('is-selected'); });
      btn.classList.add('is-selected');
      state.registroKey = btn.getAttribute('data-reg-key') || 'duvida';
      state.registroLabel = btn.getAttribute('data-label') || '';
      window.setTimeout(function () {
        showScreen('summary', true);
      }, 150);
    });
  });

  if (backBtn) {
    backBtn.addEventListener('click', function () {
      var prev = state.history.pop() || 'step1';
      showScreen(prev, false);
    });
  }

  var restartBtn = document.querySelector('[data-app-restart]');
  if (restartBtn) {
    restartBtn.addEventListener('click', function () {
      state.history = [];
      state.completed = false;
      showScreen('step1', false);
    });
  }

  // 3. Simulador Interativo Mobile-First (4 Fases SVG + Pilulas Mobile no Topo + Micro-gatilhos Contextuais)
  function initSimulator() {
    var sim = document.querySelector('[data-simulator]');
    if (!sim) return;
    var tabs = sim.querySelectorAll('[data-sim-tab]');
    var mobPills = sim.querySelectorAll('[data-sim-pill]');
    var jumpBtns = sim.querySelectorAll('[data-sim-jump]');
    var stage = sim.querySelector('[data-sim-stage]');
    var badgeEl = sim.querySelector('[data-sim-badge]');
    var statusEl = sim.querySelector('[data-sim-status]');
    var listTitleEl = sim.querySelector('[data-sim-list-title]');
    var listEl = sim.querySelector('[data-sim-list]');
    var fillEl = sim.querySelector('[data-sim-fill]');
    var captionEl = sim.querySelector('[data-sim-caption]');
    var ctaBtnEl = sim.querySelector('[data-sim-cta-btn]');
    var ctaLabelEl = sim.querySelector('[data-sim-cta-label]');
    var mobHintEl = sim.querySelector('[data-sim-mob-hint]');
    var MOB_HINTS = {
      '1': 'Fase 1 de 4 · Toque em "Execução do Projeto Legal"',
      '2': 'Fase 2 de 4 · Toque em "Entrega p/ Habite-se"',
      '3': 'Fase 3 de 4 · Toque em "Receita Federal e Averbação"',
      '4': 'Fase 4 de 4 · Última fase! Toque abaixo para avaliar seu imóvel'
    };
    var currentStep = 1;
    var userInteracted = false;
    var autoTimer = null;

    function setSimStep(stepStr) {
      currentStep = parseInt(stepStr, 10) || 1;
      tabs.forEach(function (t) {
        var tNum = parseInt(t.getAttribute('data-sim-tab'), 10);
        var isMatch = tNum === currentStep;
        t.classList.toggle('is-active', isMatch);
        t.classList.toggle('is-nudge', currentStep < 4 && tNum === currentStep + 1);
        t.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });
      if (mobHintEl && MOB_HINTS[String(currentStep)]) {
        mobHintEl.textContent = MOB_HINTS[String(currentStep)];
      }
      if (ctaBtnEl) {
        ctaBtnEl.classList.toggle('is-cta-nudge', currentStep === 4);
      }
      jumpBtns.forEach(function (n) {
        var idx = parseInt(n.getAttribute('data-sim-jump'), 10);
        n.classList.toggle('is-active', idx === currentStep);
        n.classList.toggle('is-done', idx < currentStep);
        n.classList.toggle('is-nudge', currentStep < 4 && idx === currentStep + 1);
      });
      if (stage) stage.setAttribute('data-active-step', String(currentStep));
      var meta = SIM_DATA[String(currentStep)];
      if (meta) {
        if (badgeEl) badgeEl.textContent = meta.badge;
        if (statusEl) statusEl.textContent = meta.status;
        if (listTitleEl) listTitleEl.textContent = meta.listTitle;
        if (captionEl) captionEl.textContent = meta.caption;
        if (ctaLabelEl && meta.ctaLabel) ctaLabelEl.textContent = meta.ctaLabel;
        if (ctaBtnEl && meta.modalPreset) ctaBtnEl.setAttribute('data-open-modal', meta.modalPreset);
        if (fillEl) fillEl.style.transform = 'scaleX(' + meta.fillScale + ')';
        if (listEl) {
          listEl.innerHTML = meta.items.map(function (item) {
            return '<li><svg width="16" height="16" aria-hidden="true"><use href="#ic-check"/></svg><span>' + item + '</span></li>';
          }).join('');
        }
      }
    }

    function stopAutoAndSelect(stepStr) {
      userInteracted = true;
      if (autoTimer) {
        window.clearInterval(autoTimer);
        autoTimer = null;
      }
      setSimStep(stepStr);
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        stopAutoAndSelect(tab.getAttribute('data-sim-tab'));
      });
    });

    mobPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        stopAutoAndSelect(pill.getAttribute('data-sim-pill'));
      });
    });

    jumpBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        stopAutoAndSelect(btn.getAttribute('data-sim-jump'));
      });
    });

    setSimStep('1');

    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced && 'IntersectionObserver' in window) {
      var simIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !userInteracted && !autoTimer) {
            autoTimer = window.setInterval(function () {
              if (userInteracted) return;
              var next = currentStep >= 4 ? 1 : currentStep + 1;
              setSimStep(String(next));
            }, 4600);
          } else if (!entry.isIntersecting && autoTimer) {
            window.clearInterval(autoTimer);
            autoTimer = null;
          }
        });
      }, { threshold: 0.3 });
      simIO.observe(sim);
    }
  }

  // 4. Rastreamento GA4 em todos os cliques de WhatsApp (100% compativel com GTM)
  document.querySelectorAll('[data-contact]').forEach(function (link) {
    link.addEventListener('click', function () {
      var cid = link.getAttribute('data-contact-id') || '';
      var origem = link.getAttribute('data-origem') || 'whatsapp';
      pushEvent('reg_whatsapp_click', {
        contact_id: cid,
        origem_cta: origem,
        situacao: state.situacaoLabel || 'direto',
        cidade: state.cidade || 'nao_informada',
        documento: state.registroLabel || 'nao_informado'
      });
    });
  });

  // 5. Visibilidade da Barra Mobile e do Dock Flutuante Desktop (ambos ocultos no Hero, CTA Final e Rodape)
  var heroSection = document.querySelector('#inicio');
  var endSection = document.querySelector('#contato');
  var footerSection = document.querySelector('.site-footer');
  var visibilityFlags = { hero: true, end: false, footer: false };

  function syncFloatingVisibility() {
    var shouldHide = (visibilityFlags.hero || visibilityFlags.end || visibilityFlags.footer);
    if (stickyBar) stickyBar.hidden = shouldHide;
    if (floatDock) floatDock.hidden = shouldHide;
  }

  if (heroSection && 'IntersectionObserver' in window) {
    var visIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.target === heroSection) visibilityFlags.hero = entry.isIntersecting;
        if (entry.target === endSection) visibilityFlags.end = entry.isIntersecting;
        if (entry.target === footerSection) visibilityFlags.footer = entry.isIntersecting;
      });
      syncFloatingVisibility();
    }, { threshold: 0.1 });
    visIO.observe(heroSection);
    if (endSection) visIO.observe(endSection);
    if (footerSection) visIO.observe(footerSection);
  }

  // 6. Scroll Reveal nativo em GPU (progressivo: se JS falhar, tudo permanece 100% visivel)
  function initScrollReveal() {
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) return;
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    document.documentElement.classList.add('js-anim');
    var revIO = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    items.forEach(function (el) { revIO.observe(el); });
  }

  applyFocoMirror();
  initSimulator();
  initScrollReveal();
})();
