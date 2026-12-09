/**
 * TSE XT - Modernizador Visual Dedicado ao SSO TSE (Keycloak / Odin — /realms/*)
 *
 * Corrige a falha estrutural de centralização responsiva da página de login
 * do SSO TSE (body align-items:flex-end + .box-form min-width:1100px +
 * max-device-width), aplica o Glow azul tradicional do TSE XT em
 * div.content > div.box-form e oferece alternância ON/OFF animada em tempo
 * real via FLIP (Web Animations API), sem recarregar a aba e sem pulos.
 */

window.JEPessoasSsoModernizer = (function () {
  'use strict';

  const STORAGE_KEY_PRD = 'xtEnabledSso';
  const STORAGE_KEY_HMG = 'xtEnabledSsoHmg';
  const LOCAL_CACHE_KEY_PRD = 'je_xt_sso_enabled';
  const LOCAL_CACHE_KEY_HMG = 'je_xt_sso_hmg_enabled';

  function isHmgSsoHost(hostname) {
    const h = String(hostname || (typeof window !== 'undefined' && window.location && window.location.hostname) || '').toLowerCase();
    return /(?:^|-)hmg\.tse\.jus\.br$/i.test(h);
  }

  function getActiveStorageKey() {
    return isHmgSsoHost() ? STORAGE_KEY_HMG : STORAGE_KEY_PRD;
  }

  function getActiveLocalCacheKey() {
    return isHmgSsoHost() ? LOCAL_CACHE_KEY_HMG : LOCAL_CACHE_KEY_PRD;
  }
  const FLIP_DURATION_MS = 520;
  const FLIP_REDUCED_DURATION_MS = 420;
  const FLIP_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const FLIP_REDUCED_EASING = 'cubic-bezier(0.25, 1, 0.5, 1)';

  let activeAnimations = [];
  let initialized = false;

  function readCachedEnabled() {
    try {
      return localStorage.getItem(getActiveLocalCacheKey()) !== 'false';
    } catch (_) {
      return true;
    }
  }

  function writeCachedEnabled(enabled) {
    try {
      localStorage.setItem(getActiveLocalCacheKey(), enabled ? 'true' : 'false');
    } catch (_) {}
  }

  function prefersReducedMotion() {
    try {
      return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (_) {
      return false;
    }
  }

  function isSsoAuthPage() {
    if (typeof document === 'undefined') return false;
    return Boolean(
      document.querySelector('div.content > div.box-form, div.content > div.box-form-center, .box-form, .box-form-center, #kc-content, #kc-form-login')
    );
  }

  function getCardElement() {
    return document.querySelector('div.content > div.box-form, div.content > div.box-form-center, .box-form, .box-form-center');
  }

  function setToggleLabelContent(labelEl, enabled) {
    if (!labelEl) return;
    const prefix = document.createTextNode(enabled ? '✨ ' : '🏛️ ');
    const strong = document.createElement('strong');
    strong.textContent = 'TSE XT';
    const suffix = document.createTextNode(enabled ? ' Ativo' : ' Desligado');
    labelEl.replaceChildren(prefix, strong, suffix);
  }

  function syncToggleUi(enabled) {
    const toggleBtn = document.getElementById('je-theme-toggle-floating');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      toggleBtn.setAttribute(
        'title',
        enabled
          ? 'Clique para alternar para o layout original do SSO TSE'
          : 'Clique para alternar para o visual centralizado TSE XT'
      );
    }
    const labels = document.querySelectorAll('#je-persistent-toggle-bar .je-toggle-label');
    labels.forEach((lbl) => setToggleLabelContent(lbl, enabled));
  }

  function applyClasses(enabled) {
    const root = document.documentElement;
    const body = document.body;
    if (root) {
      root.classList.add('je-xt-sso', 'je-login-page');
      root.classList.toggle('je-xt-enabled', enabled);
      root.classList.toggle('je-xt-disabled', !enabled);
    }
    if (body) {
      body.classList.add('je-xt-sso', 'je-login-page');
      body.classList.toggle('je-xt-enabled', enabled);
      body.classList.toggle('je-xt-disabled', !enabled);
    }
    writeCachedEnabled(enabled);
    syncToggleUi(enabled);
  }

  function cancelActiveAnimations(card) {
    if (activeAnimations.length > 0) {
      activeAnimations.forEach((anim) => {
        try { anim.cancel(); } catch (_) {}
      });
      activeAnimations = [];
    }
    if (card && card.style) {
      card.style.width = '';
      card.style.minWidth = '';
      card.style.maxWidth = '';
      card.style.boxSizing = '';
    }
  }

  function isVisibleElement(el) {
    if (!el || typeof window.getComputedStyle !== 'function') return false;
    return window.getComputedStyle(el).display !== 'none';
  }

  /**
   * Alterna entre o layout nativo e o layout centralizado TSE XT usando FLIP
   * com compensação exata da largura inicial no novo container flex/grid,
   * garantindo trajetória contínua sem salto de 1px no início nem no fim.
   */
  function setSsoEnabled(nextEnabled, options) {
    const opts = options || {};
    const shouldAnimate = Boolean(opts.animate);
    const isReduced = prefersReducedMotion();
    const duration = isReduced ? FLIP_REDUCED_DURATION_MS : FLIP_DURATION_MS;
    const easing = isReduced ? FLIP_REDUCED_EASING : FLIP_EASING;
    const root = document.documentElement;
    if (root) root.classList.remove('je-sso-entering');

    const card = getCardElement();
    if (!shouldAnimate || !card || typeof card.animate !== 'function' || typeof card.getBoundingClientRect !== 'function') {
      cancelActiveAnimations(card);
      applyClasses(nextEnabled);
      return;
    }

    const logo = document.querySelector('.main > .logo');
    const sysTitle = document.querySelector('div.content > .sistema-cliente');

    // 1. FIRST: captura geometria real (inclusive no meio de animação em voo)
    const firstCard = card.getBoundingClientRect();
    const firstCS = window.getComputedStyle(card);
    const firstRadius = firstCS.borderRadius;
    const firstLogo = isVisibleElement(logo) ? logo.getBoundingClientRect() : null;
    const firstTitle = isVisibleElement(sysTitle) ? sysTitle.getBoundingClientRect() : null;

    cancelActiveAnimations(card);

    // 2. LAST: aplica estado alvo de forma síncrona (antes de qualquer paint)
    applyClasses(nextEnabled);

    const lastCard = card.getBoundingClientRect();
    const lastCS = window.getComputedStyle(card);
    const lastRadius = lastCS.borderRadius;

    if (firstCard.width <= 0 || lastCard.width <= 0) {
      return;
    }

    // 3. INVERT: mede a posição exata onde o novo layout posiciona o card quando
    //    sua largura border-box ainda é firstCard.width, evitando desvio durante o resize.
    card.style.boxSizing = 'border-box';
    card.style.minWidth = '0px';
    card.style.maxWidth = 'none';
    card.style.width = `${firstCard.width}px`;

    const startCard = card.getBoundingClientRect();
    const startLogo = isVisibleElement(logo) ? logo.getBoundingClientRect() : null;
    const startTitle = isVisibleElement(sysTitle) ? sysTitle.getBoundingClientRect() : null;

    card.style.width = '';

    const dxCard = firstCard.left - startCard.left;
    const dyCard = firstCard.top - startCard.top;
    const dwCard = Math.abs(firstCard.width - lastCard.width);

    const animations = [];

    if (Math.abs(dxCard) > 0.5 || Math.abs(dyCard) > 0.5 || dwCard > 0.5 || firstRadius !== lastRadius) {
      const cardAnim = card.animate(
        [
          {
            width: `${firstCard.width}px`,
            transform: `translate3d(${dxCard}px, ${dyCard}px, 0)`,
            borderRadius: firstRadius
          },
          {
            width: `${lastCard.width}px`,
            transform: 'translate3d(0, 0, 0)',
            borderRadius: lastRadius
          }
        ],
        {
          duration,
          easing
        }
      );
      animations.push(cardAnim);
    }

    if (logo && typeof logo.animate === 'function' && startLogo && startLogo.width > 0) {
      if (firstLogo && firstLogo.width > 0) {
        const dxLogo = firstLogo.left - startLogo.left;
        const dyLogo = firstLogo.top - startLogo.top;
        const sxLogo = firstLogo.width / startLogo.width;
        const syLogo = firstLogo.height / startLogo.height;
        if (Math.abs(dxLogo) > 0.5 || Math.abs(dyLogo) > 0.5 || Math.abs(sxLogo - 1) > 0.02) {
          animations.push(
            logo.animate(
              [
                {
                  transformOrigin: 'top left',
                  transform: `translate3d(${dxLogo}px, ${dyLogo}px, 0) scale(${sxLogo}, ${syLogo})`
                },
                {
                  transformOrigin: 'top left',
                  transform: 'translate3d(0, 0, 0) scale(1, 1)'
                }
              ],
              { duration, easing }
            )
          );
        }
      } else {
        animations.push(
          logo.animate(
            [
              { opacity: 0, transform: 'translate3d(0, -8px, 0) scale(0.92)' },
              { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }
            ],
            { duration, easing }
          )
        );
      }
    }

    if (sysTitle && typeof sysTitle.animate === 'function' && firstTitle && startTitle && firstTitle.width > 0 && startTitle.width > 0) {
      const dxTitle = firstTitle.left - startTitle.left;
      const dyTitle = firstTitle.top - startTitle.top;
      if (Math.abs(dxTitle) > 0.5 || Math.abs(dyTitle) > 0.5) {
        animations.push(
          sysTitle.animate(
            [
              { transform: `translate3d(${dxTitle}px, ${dyTitle}px, 0)` },
              { transform: 'translate3d(0, 0, 0)' }
            ],
            { duration, easing }
          )
        );
      }
    }

    activeAnimations = animations;

    if (animations.length === 0) {
      card.style.minWidth = '';
      card.style.maxWidth = '';
      card.style.boxSizing = '';
      return;
    }

    const batch = animations;
    Promise.allSettled(batch.map((a) => a.finished)).then(() => {
      if (activeAnimations !== batch) return;
      activeAnimations = [];
      card.style.minWidth = '';
      card.style.maxWidth = '';
      card.style.boxSizing = '';
    });
  }

  function createPersistentToggle(initialEnabled) {
    if (!document.body || document.getElementById('je-persistent-toggle-bar')) {
      syncToggleUi(initialEnabled);
      return;
    }

    const toggleBar = document.createElement('aside');
    toggleBar.id = 'je-persistent-toggle-bar';
    toggleBar.className = 'je-persistent-toggle-bar';
    toggleBar.setAttribute('aria-label', 'Controle Visual TSE XT');

    const container = document.createElement('div');
    container.id = 'je-theme-toggle-floating';
    container.className = 'je-toggle-container je-floating-toggle';
    container.setAttribute('role', 'button');
    container.setAttribute('tabindex', '0');

    const label = document.createElement('span');
    label.className = 'je-toggle-label';
    setToggleLabelContent(label, initialEnabled);

    const switchTrack = document.createElement('div');
    switchTrack.className = 'je-toggle-switch';

    container.appendChild(label);
    container.appendChild(switchTrack);
    toggleBar.appendChild(container);
    document.body.appendChild(toggleBar);
    syncToggleUi(initialEnabled);

    const handleUserToggle = (e) => {
      if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      e.stopPropagation();
      const currentlyEnabled = document.body.classList.contains('je-xt-enabled');
      const nextState = !currentlyEnabled;
      setSsoEnabled(nextState, { animate: true });
      try {
        const key = getActiveStorageKey();
        chrome.storage?.local?.set({ [key]: nextState });
      } catch (_) {}
    };

    container.addEventListener('click', handleUserToggle);
    container.addEventListener('keydown', handleUserToggle);
  }

  function cleanupNonAuthPage() {
    const root = document.documentElement;
    if (root) {
      root.classList.remove('je-xt-sso', 'je-login-page', 'je-xt-enabled', 'je-xt-disabled', 'je-sso-entering');
    }
    if (document.body) {
      document.body.classList.remove('je-xt-sso', 'je-login-page', 'je-xt-enabled', 'je-xt-disabled');
    }
  }

  function init() {
    if (initialized || !document.body) return;
    if (!isSsoAuthPage()) {
      cleanupNonAuthPage();
      return;
    }
    initialized = true;

    const cachedEnabled = readCachedEnabled();
    applyClasses(cachedEnabled);
    createPersistentToggle(cachedEnabled);

    // Limpa a classe de entrada inicial assim que a animação de abertura encerra
    setTimeout(() => {
      if (document.documentElement) {
        document.documentElement.classList.remove('je-sso-entering');
      }
    }, 600);

    try {
      const key = getActiveStorageKey();
      chrome.storage?.local?.get({ [key]: true }, (items) => {
        const storageEnabled = !items || items[key] !== false;
        const currentEnabled = document.body.classList.contains('je-xt-enabled');
        writeCachedEnabled(storageEnabled);
        if (storageEnabled !== currentEnabled) {
          setSsoEnabled(storageEnabled, { animate: true });
        }
      });
    } catch (_) {}
  }

  // Pré-aplicação síncrona em document_start (0ms, zero FOUC e zero pulo no 1º frame)
  try {
    if (typeof document !== 'undefined' && document.documentElement) {
      const preEnabled = readCachedEnabled();
      document.documentElement.classList.add('je-xt-sso', 'je-login-page');
      if (preEnabled) {
        document.documentElement.classList.add('je-xt-enabled', 'je-sso-entering');
        document.documentElement.classList.remove('je-xt-disabled');
      } else {
        document.documentElement.classList.add('je-xt-disabled');
        document.documentElement.classList.remove('je-xt-enabled');
      }
    }
  } catch (_) {}

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  // Sincroniza em tempo real quando o usuário alterna a chave do SSO no popup
  try {
    chrome.storage?.onChanged?.addListener((changes, area) => {
      const key = getActiveStorageKey();
      if (area !== 'local' || !changes || !changes[key] || !initialized || !document.body) return;
      const nextState = changes[key].newValue !== false;
      const currentlyEnabled = document.body.classList.contains('je-xt-enabled');
      if (nextState === currentlyEnabled) return;
      setSsoEnabled(nextState, { animate: true });
    });
  } catch (_) {}

  // Responde ao popup/background (isReportRunning / extensionUpdatedBanner)
  try {
    chrome.runtime?.onMessage?.addListener((message, _sender, sendResponse) => {
      if (message && message.action === 'isReportRunning') {
        if (sendResponse) sendResponse({ running: false });
      } else if (message && message.action === 'extensionUpdatedBanner') {
        if (document.body && !document.getElementById('je-xt-update-toast')) {
          const toast = document.createElement('div');
          toast.id = 'je-xt-update-toast';
          toast.setAttribute('role', 'status');
          toast.style.cssText = 'position:fixed;bottom:18px;left:18px;z-index:2147483640;display:inline-flex;align-items:center;gap:10px;padding:10px 14px;border-radius:10px;background:#0a2540;color:#ffffff;font-family:system-ui,sans-serif;font-size:12.5px;font-weight:600;box-shadow:0 8px 24px rgba(10,37,64,0.28);';
          const textSpan = document.createElement('span');
          textSpan.textContent = 'TSE XT atualizado — recarregue quando terminar';
          const closeBtn = document.createElement('button');
          closeBtn.type = 'button';
          closeBtn.textContent = '×';
          closeBtn.setAttribute('aria-label', 'Fechar aviso');
          closeBtn.style.cssText = 'padding:0 4px;border:none;background:transparent;color:#cbd5e1;font-size:16px;cursor:pointer;';
          closeBtn.addEventListener('click', () => toast.remove());
          toast.appendChild(textSpan);
          toast.appendChild(closeBtn);
          document.body.appendChild(toast);
        }
        if (sendResponse) sendResponse({ shown: true });
      }
    });
  } catch (_) {}

  return {
    STORAGE_KEY_PRD,
    STORAGE_KEY_HMG,
    LOCAL_CACHE_KEY_PRD,
    LOCAL_CACHE_KEY_HMG,
    isHmgSsoHost,
    getActiveStorageKey,
    getActiveLocalCacheKey,
    isSsoAuthPage,
    setSsoEnabled,
    createPersistentToggle,
    init
  };
})();
