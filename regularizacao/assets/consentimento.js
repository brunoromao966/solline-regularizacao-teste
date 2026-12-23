/* Consent Mode v2 Avancado — exclusivo de /regularizacao/. Zero cookies antes do aceite. */
(function () {
  'use strict';

  var CONSENT_KEY = 'solline.regularizacao.consentimento.v2';
  var ATTR_KEY = 'solline.regularizacao.atribuicao.v1';
  var RETURN_POS_KEY = CONSENT_KEY + '.returnPos';
  var CONTAINER_ID = 'GTM-K6K2ZRN';
  var CONSENT_TTL_MS = 180 * 24 * 60 * 60 * 1000; // 180 dias
  var ATTR_TTL_MS = 90 * 24 * 60 * 60 * 1000;     // 90 dias

  var DENIED = {
    ad_storage: 'denied',
    analytics_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  };
  var GRANTED = {
    ad_storage: 'granted',
    analytics_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted'
  };

  var gtmLoaded = false;
  var currentChoice = null; // true | false | null
  var isLandingPage = /^\/regularizacao\/?$/.test(location.pathname);
  var isProdHost = location.hostname === 'sollinearq.com.br';
  var isPrivacyPage = /privacidade\.html$/i.test(location.pathname);

  // 1. Inicializacao imediata da dataLayer e Consent Mode v2 Default (ANTES do GTM)
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    analytics_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500
  });
  window.gtag('set', 'ads_data_redaction', true);
  window.gtag('set', 'url_passthrough', true);

  // 2. Captura de gclid / UTMs SOMENTE em memoria JS antes do aceite (100% blindado ANPD)
  function captureUrlAttribution() {
    var params = new URLSearchParams(location.search);
    var keys = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'foco'];
    var found = {};
    var hasAny = false;
    for (var i = 0; i < keys.length; i++) {
      var val = params.get(keys[i]);
      if (val) {
        found[keys[i]] = val.slice(0, 180);
        hasAny = true;
      }
    }
    if (hasAny) {
      found.capturedAt = Date.now();
      window.__sollineAttribution = found;
    }
  }
  captureUrlAttribution();

  function persistAttributionIfAllowed(allowed) {
    try {
      if (!allowed) {
        localStorage.removeItem(ATTR_KEY);
        return;
      }
      if (window.__sollineAttribution) {
        var payload = Object.assign({}, window.__sollineAttribution, {
          expiresAt: Date.now() + ATTR_TTL_MS
        });
        localStorage.setItem(ATTR_KEY, JSON.stringify(payload));
      } else {
        // Limpa atribuicao expirada se houver
        var raw = localStorage.getItem(ATTR_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && parsed.expiresAt && Date.now() > parsed.expiresAt) {
            localStorage.removeItem(ATTR_KEY);
          }
        }
      }
    } catch (_) { /* storage indisponivel */ }
  }

  function readConsent() {
    try {
      var raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      var saved = JSON.parse(raw);
      if (!saved || saved.version !== 2 || typeof saved.measurement !== 'boolean') return null;
      if (saved.expiresAt && Date.now() > saved.expiresAt) {
        localStorage.removeItem(CONSENT_KEY);
        return null;
      }
      return saved.measurement;
    } catch (_) {
      return null;
    }
  }

  function writeConsent(allowed) {
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({
        version: 2,
        measurement: Boolean(allowed),
        updatedAt: Date.now(),
        expiresAt: Date.now() + CONSENT_TTL_MS
      }));
      return true;
    } catch (_) {
      return false;
    }
  }

  function applySignals(allowed) {
    window.gtag('consent', 'update', Object.assign({}, allowed ? GRANTED : DENIED));
    window.gtag('set', 'ads_data_redaction', !allowed);
    persistAttributionIfAllowed(allowed);
  }

  function loadGtmAdvanced() {
    // Carrega exclusivamente em producao na LP /regularizacao/ (nunca em copias locais nem privacidade.html)
    if (gtmLoaded || !isProdHost || !isLandingPage) return;
    gtmLoaded = true;
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var script = document.createElement('script');
    script.id = 'solline-reg-gtm';
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + CONTAINER_ID;
    document.head.appendChild(script);
  }

  // 3. Le escolha existente imediatamente (antes de concluir os 500ms de wait_for_update)
  currentChoice = readConsent();
  if (currentChoice === true) {
    applySignals(true);
  } else if (currentChoice === false) {
    persistAttributionIfAllowed(false);
  }

  // Consent Mode v2 Avancado: carrega GTM em producao ja respeitando o estado 'denied' ou 'granted'
  loadGtmAdvanced();

  // Exposicao limpa para depuracao controlada e integracao com script.js
  window.SollineConsent = {
    getState: function () { return currentChoice; },
    openPreferences: function () { openModal(); }
  };

  // Restaura posicao de rolagem apos revogacao limpa
  function restoreScrollPosition() {
    try {
      var pos = sessionStorage.getItem(RETURN_POS_KEY);
      if (pos !== null) {
        sessionStorage.removeItem(RETURN_POS_KEY);
        var y = parseInt(pos, 10);
        if (!isNaN(y) && y > 0) window.scrollTo(0, y);
      }
    } catch (_) {}
  }

  var bannerEl = null;
  var modalEl = null;
  var lastFocus = null;

  function setBannerVisible(visible) {
    if (!bannerEl) return;
    bannerEl.hidden = !visible;
    document.body.classList.toggle('has-consent-banner', visible);
    document.dispatchEvent(new CustomEvent('solline:consent-banner', { detail: { visible: visible } }));
  }

  function handleDecision(allowed, fromModal) {
    var previous = currentChoice;
    currentChoice = Boolean(allowed);
    writeConsent(currentChoice);
    applySignals(currentChoice);
    setBannerVisible(false);
    if (fromModal) closeModal();
    syncModalState();

    // Revogacao limpa: se mudou de Aceito para Rejeitado na LP, recarrega mantendo a posicao
    if (previous === true && currentChoice === false && !isPrivacyPage) {
      try { sessionStorage.setItem(RETURN_POS_KEY, String(window.scrollY || 0)); } catch (_) {}
      location.reload();
    }
  }

  function buildBanner() {
    var div = document.createElement('aside');
    div.className = 'reg-consent-bar';
    div.setAttribute('role', 'region');
    div.setAttribute('aria-label', 'Preferências de privacidade e cookies');
    div.hidden = true;

    div.innerHTML =
      '<div class="reg-consent-bar__inner">' +
        '<div class="reg-consent-bar__copy">' +
          '<p class="reg-consent-bar__text">' +
            'Usamos cookies opcionais para medir anúncios e melhorar sua experiência. ' +
            '<a href="privacidade.html">Política de Privacidade</a> · ' +
            '<button type="button" class="reg-consent-link" data-consent-open-modal>Preferências</button>' +
          '</p>' +
        '</div>' +
        '<div class="reg-consent-bar__actions">' +
          '<button type="button" class="reg-consent-btn reg-consent-btn--secondary" data-consent-reject>Rejeitar opcionais</button>' +
          '<button type="button" class="reg-consent-btn reg-consent-btn--primary" data-consent-accept>Aceitar todos</button>' +
        '</div>' +
      '</div>';

    div.querySelector('[data-consent-accept]').addEventListener('click', function () {
      handleDecision(true, false);
    });
    div.querySelector('[data-consent-reject]').addEventListener('click', function () {
      handleDecision(false, false);
    });
    div.querySelector('[data-consent-open-modal]').addEventListener('click', function () {
      openModal();
    });

    document.body.appendChild(div);
    return div;
  }

  function buildModal() {
    var wrap = document.createElement('div');
    wrap.className = 'reg-consent-modal';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'reg-consent-modal-title');
    wrap.hidden = true;

    wrap.innerHTML =
      '<div class="reg-consent-modal__backdrop" data-consent-close></div>' +
      '<div class="reg-consent-modal__dialog">' +
        '<div class="reg-consent-modal__head">' +
          '<h2 id="reg-consent-modal-title">Preferências de privacidade</h2>' +
          '<button type="button" class="reg-consent-modal__close" aria-label="Fechar preferências" data-consent-close>&times;</button>' +
        '</div>' +
        '<p class="reg-consent-modal__intro">Escolha se deseja autorizar cookies de análise e medição de campanhas nesta página. A sua escolha fica salva localmente por 180 dias e pode ser alterada a qualquer momento.</p>' +
        '<div class="reg-consent-item">' +
          '<div><strong>Essenciais de funcionamento</strong><p>Guardam sua preferência de privacidade e garantem a exibição segura da página. Sempre ativos.</p></div>' +
          '<span class="reg-consent-badge">Sempre ativo</span>' +
        '</div>' +
        '<div class="reg-consent-item">' +
          '<div><strong>Análise e medição de campanhas (Google Ads e GA4)</strong><p>Permite medir cliques, uso do pré-diagnóstico e desempenho dos anúncios com cookies. Se rejeitado, nenhum cookie opcional é gravado.</p></div>' +
          '<span class="reg-consent-status" data-consent-status>Não escolhido</span>' +
        '</div>' +
        '<div class="reg-consent-modal__actions">' +
          '<button type="button" class="reg-consent-btn reg-consent-btn--secondary" data-modal-reject>Rejeitar opcionais</button>' +
          '<button type="button" class="reg-consent-btn reg-consent-btn--primary" data-modal-accept>Aceitar todos</button>' +
        '</div>' +
        '<p class="reg-consent-modal__foot">Leia todos os detalhes na nossa <a href="privacidade.html">Política de Privacidade</a>.</p>' +
      '</div>';

    wrap.querySelectorAll('[data-consent-close]').forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });
    wrap.querySelector('[data-modal-accept]').addEventListener('click', function () {
      handleDecision(true, true);
    });
    wrap.querySelector('[data-modal-reject]').addEventListener('click', function () {
      handleDecision(false, true);
    });
    wrap.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') closeModal();
    });

    document.body.appendChild(wrap);
    return wrap;
  }

  function syncModalState() {
    if (!modalEl) return;
    var statusEl = modalEl.querySelector('[data-consent-status]');
    if (!statusEl) return;
    if (currentChoice === true) {
      statusEl.textContent = 'Autorizado';
      statusEl.className = 'reg-consent-status is-on';
    } else if (currentChoice === false) {
      statusEl.textContent = 'Rejeitado';
      statusEl.className = 'reg-consent-status is-off';
    } else {
      statusEl.textContent = 'Não escolhido';
      statusEl.className = 'reg-consent-status';
    }
  }

  function openModal() {
    if (!modalEl) modalEl = buildModal();
    lastFocus = document.activeElement;
    syncModalState();
    modalEl.hidden = false;
    var closeBtn = modalEl.querySelector('.reg-consent-modal__close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.hidden = true;
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function initUI() {
    restoreScrollPosition();
    modalEl = buildModal();
    syncModalState();

    // Revela botoes [data-reg-preferences] no rodape e na privacidade.html
    document.querySelectorAll('[data-reg-preferences]').forEach(function (el) {
      el.hidden = false;
      el.addEventListener('click', openModal);
    });

    // Na privacidade.html o banner nao abre sozinho; na LP abre somente se ainda nao houve escolha
    if (!isPrivacyPage) {
      bannerEl = buildBanner();
      if (currentChoice === null) {
        setBannerVisible(true);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUI);
  } else {
    initUI();
  }
})();
