import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const rootDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ssoJsCode = readFileSync(path.join(rootDir, 'content/modules/ssoModernizer.js'), 'utf8');
const ssoCssCode = readFileSync(path.join(rootDir, 'content/sso.css'), 'utf8');

function makeClassList(initial = []) {
  const set = new Set(initial);
  return {
    _set: set,
    add(...cls) { cls.forEach((c) => set.add(c)); },
    remove(...cls) { cls.forEach((c) => set.delete(c)); },
    contains(c) { return set.has(c); },
    toggle(c, force) {
      const next = force === undefined ? !set.has(c) : Boolean(force);
      if (next) set.add(c); else set.delete(c);
      return next;
    }
  };
}

function createSsoHarness({ cachedLocal = null, storageEnabled = true, isAuthDom = true, reducedMotion = false, hostname = 'sso.tse.jus.br' } = {}) {
  const isHmg = /(?:^|-)hmg\.tse\.jus\.br$/i.test(hostname);
  const cacheKey = isHmg ? 'je_xt_sso_hmg_enabled' : 'je_xt_sso_enabled';
  const storageKey = isHmg ? 'xtEnabledSsoHmg' : 'xtEnabledSso';
  const localData = new Map();
  if (cachedLocal !== null) localData.set(cacheKey, cachedLocal);
  const storageData = { [storageKey]: storageEnabled };
  let storageChangeListener = null;
  let runtimeMessageListener = null;
  let reloadCalls = 0;

  const htmlEl = { classList: makeClassList() };
  const bodyChildren = [];
  const elementsById = new Map();

  let currentRectMode = 'xt';
  const cardAnimations = [];
  let resolveAllAnims = [];

  const cardEl = {
    tagName: 'DIV',
    className: 'box-form',
    style: { width: '', minWidth: '', maxWidth: '', boxSizing: '' },
    getBoundingClientRect() {
      if (this.style.width === '1124px' && currentRectMode === 'xt') {
        // Estado intermediário medido no container XT com largura inicial nativa
        return { left: 69, top: 380, width: 1124, height: 340 };
      }
      if (this.style.width === '540px' && currentRectMode === 'native') {
        return { left: 722, top: 431, width: 540, height: 320 };
      }
      if (currentRectMode === 'native') {
        return { left: -38, top: 431, width: 1124, height: 385 };
      }
      return { left: 361, top: 380, width: 540, height: 320 };
    },
    animate(keyframes, options) {
      let finishResolve;
      const finished = new Promise((r) => { finishResolve = r; });
      const anim = {
        keyframes,
        options,
        cancelled: false,
        finished,
        cancel() { this.cancelled = true; finishResolve(); }
      };
      cardAnimations.push(anim);
      resolveAllAnims.push(finishResolve);
      return anim;
    }
  };

  const logoEl = {
    tagName: 'DIV',
    className: 'logo',
    getBoundingClientRect() {
      return currentRectMode === 'native'
        ? { left: -146, top: 437, width: 108, height: 126 }
        : { left: 253, top: 428, width: 108, height: 115 };
    },
    animate(keyframes, options) {
      let finishResolve;
      const finished = new Promise((r) => { finishResolve = r; });
      resolveAllAnims.push(finishResolve);
      return { keyframes, options, finished, cancel() { finishResolve(); } };
    }
  };

  const titleEl = {
    tagName: 'DIV',
    className: 'sistema-cliente',
    getBoundingClientRect() {
      return currentRectMode === 'native'
        ? { left: -38, top: 377, width: 371, height: 54 }
        : { left: 361, top: 332, width: 240, height: 48 };
    },
    animate(keyframes, options) {
      let finishResolve;
      const finished = new Promise((r) => { finishResolve = r; });
      resolveAllAnims.push(finishResolve);
      return { keyframes, options, finished, cancel() { finishResolve(); } };
    }
  };

  function makeCreatedNode(tag) {
    const attrs = new Map();
    const listeners = {};
    const node = {
      tagName: tag.toUpperCase(),
      id: '',
      className: '',
      textContent: '',
      style: { cssText: '' },
      children: [],
      listeners,
      setAttribute(k, v) { attrs.set(k, String(v)); },
      getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
      appendChild(child) {
        this.children.push(child);
        if (child && child.id) elementsById.set(child.id, child);
        return child;
      },
      replaceChildren(...nodes) {
        this.children = nodes;
        this.textContent = nodes.map((n) => n.textContent || '').join('');
      },
      remove() {
        if (this.id) elementsById.delete(this.id);
      },
      addEventListener(ev, fn) { listeners[ev] = fn; }
    };
    return new Proxy(node, {
      set(target, prop, value) {
        target[prop] = value;
        if (prop === 'id' && value) elementsById.set(value, target);
        return true;
      }
    });
  }

  const bodyEl = {
    classList: makeClassList(),
    appendChild(node) {
      bodyChildren.push(node);
      if (node.id) elementsById.set(node.id, node);
      const walk = (n) => {
        if (!n || !n.children) return;
        n.children.forEach((c) => {
          if (c && c.id) elementsById.set(c.id, c);
          walk(c);
        });
      };
      walk(node);
      return node;
    }
  };

  // Sincroniza modo de geometria simulada com a classe je-xt-enabled do body
  const origToggle = bodyEl.classList.toggle.bind(bodyEl.classList);
  bodyEl.classList.toggle = (cls, force) => {
    const res = origToggle(cls, force);
    if (cls === 'je-xt-enabled') {
      currentRectMode = bodyEl.classList.contains('je-xt-enabled') ? 'xt' : 'native';
    }
    return res;
  };

  const document = {
    readyState: 'complete',
    documentElement: htmlEl,
    body: bodyEl,
    createTextNode(t) { return { nodeType: 3, textContent: String(t) }; },
    createElement: makeCreatedNode,
    getElementById(id) { return elementsById.get(id) || null; },
    querySelector(sel) {
      if (!isAuthDom) return null;
      if (sel.includes('box-form')) return cardEl;
      if (sel === '.main > .logo') return logoEl;
      if (sel === 'div.content > .sistema-cliente') return titleEl;
      return null;
    },
    querySelectorAll(sel) {
      if (sel === '#je-persistent-toggle-bar .je-toggle-label') {
        const bar = elementsById.get('je-persistent-toggle-bar');
        if (!bar) return [];
        const btn = bar.children[0];
        return btn ? [btn.children[0]] : [];
      }
      return [];
    },
    addEventListener() {}
  };

  const window = {
    location: { hostname, reload: () => { reloadCalls += 1; } },
    matchMedia: () => ({ matches: reducedMotion }),
    getComputedStyle(el) {
      if (el === cardEl) {
        return {
          display: 'flex',
          borderRadius: currentRectMode === 'native' ? '15px 0px 0px 15px' : '20px'
        };
      }
      return { display: 'flex' };
    }
  };

  const chrome = {
    storage: {
      local: {
        get(defaults, cb) { cb(Object.assign({}, defaults, storageData)); },
        set(patch, cb) { Object.assign(storageData, patch); cb?.(); }
      },
      onChanged: {
        addListener(fn) { storageChangeListener = fn; }
      }
    },
    runtime: {
      onMessage: {
        addListener(fn) { runtimeMessageListener = fn; }
      }
    }
  };

  const localStorage = {
    getItem(k) { return localData.has(k) ? localData.get(k) : null; },
    setItem(k, v) { localData.set(k, String(v)); }
  };

  const timers = [];
  const ctx = vm.createContext({
    window,
    document,
    chrome,
    localStorage,
    Promise,
    Math,
    Boolean,
    String,
    setTimeout: (fn) => { timers.push(fn); return timers.length; },
    clearTimeout: () => {}
  });

  vm.runInContext(ssoJsCode, ctx);

  return {
    window,
    document,
    htmlEl,
    bodyEl,
    cardEl,
    elementsById,
    storageData,
    localData,
    cardAnimations,
    timers,
    getReloadCalls: () => reloadCalls,
    finishAnimations: async () => {
      const fns = resolveAllAnims.splice(0);
      fns.forEach((fn) => fn());
      await new Promise((r) => setImmediate(r));
    },
    triggerStorageChange: (newValue, key = storageKey) => {
      storageData[key] = newValue;
      storageChangeListener?.({ [key]: { newValue } }, 'local');
    },
    sendRuntimeMessage: (msg) => {
      let resp = null;
      runtimeMessageListener?.(msg, {}, (r) => { resp = r; });
      return resp;
    }
  };
}

test('ssoModernizer — monta estado ativo sem FOUC, injeta toggle acessível e alterna ON/OFF com FLIP sem recarregar a página', async () => {
  const h = createSsoHarness({ cachedLocal: 'true', storageEnabled: true });

  assert.equal(h.htmlEl.classList.contains('je-xt-sso'), true);
  assert.equal(h.bodyEl.classList.contains('je-xt-enabled'), true);

  const toggleBtn = h.elementsById.get('je-theme-toggle-floating');
  assert.ok(toggleBtn, 'Deve injetar o botão flutuante do TSE XT na tela do SSO');
  assert.equal(toggleBtn.getAttribute('aria-pressed'), 'true');
  assert.match(toggleBtn.children[0].textContent, /TSE XT Ativo/);

  // Clica para desligar: deve animar via FLIP (sem location.reload!) e persistir false
  let prevented = false;
  toggleBtn.listeners.click({
    type: 'click',
    preventDefault: () => { prevented = true; },
    stopPropagation: () => {}
  });

  assert.equal(prevented, true);
  assert.equal(h.getReloadCalls(), 0, 'Alternar o TSE XT no SSO nunca deve recarregar a página');
  assert.equal(h.bodyEl.classList.contains('je-xt-disabled'), true);
  assert.equal(h.bodyEl.classList.contains('je-xt-enabled'), false);
  assert.equal(h.storageData.xtEnabledSso, false);
  assert.equal(h.localData.get('je_xt_sso_enabled'), 'false');
  assert.equal(toggleBtn.getAttribute('aria-pressed'), 'false');
  assert.match(toggleBtn.children[0].textContent, /TSE XT Desligado/);

  // Verifica os keyframes FLIP gerados para div.box-form (compensação exata sem pulo)
  assert.equal(h.cardAnimations.length, 1);
  const animOff = h.cardAnimations[0];
  assert.equal(animOff.keyframes[0].width, '540px');
  assert.equal(animOff.keyframes[1].width, '1124px');
  assert.equal(animOff.keyframes[0].borderRadius, '20px');
  assert.equal(animOff.keyframes[1].borderRadius, '15px 0px 0px 15px');
  assert.equal(h.cardEl.style.minWidth, '0px');

  await h.finishAnimations();
  assert.equal(h.cardEl.style.minWidth, '', 'Limpa estilos inline temporários ao encerrar a animação FLIP');

  // Reativa pelo teclado (tecla Enter)
  toggleBtn.listeners.keydown({
    type: 'keydown',
    key: 'Enter',
    preventDefault: () => {},
    stopPropagation: () => {}
  });
  assert.equal(h.bodyEl.classList.contains('je-xt-enabled'), true);
  assert.equal(h.storageData.xtEnabledSso, true);
  assert.equal(h.cardAnimations.length, 2);
  assert.equal(h.cardAnimations[1].keyframes[0].width, '1124px');
  assert.equal(h.cardAnimations[1].keyframes[1].width, '540px');
  await h.finishAnimations();
});

test('ssoModernizer — sincroniza ao vivo via chrome.storage.onChanged, respeita prefers-reduced-motion e ignora páginas não-Keycloak', () => {
  // 1) Página sob /realms/ sem formulário Keycloak não recebe nenhuma classe nem toggle
  const nonAuth = createSsoHarness({ isAuthDom: false });
  assert.equal(nonAuth.htmlEl.classList.contains('je-xt-sso'), false);
  assert.equal(nonAuth.elementsById.get('je-persistent-toggle-bar'), undefined);

  // 2) Com prefers-reduced-motion: reduce, usa curva FLIP suavizada (420ms, sem overshoot e sem pulo seco)
  const reduced = createSsoHarness({ cachedLocal: 'true', storageEnabled: true, reducedMotion: true });
  reduced.triggerStorageChange(false);
  assert.equal(reduced.bodyEl.classList.contains('je-xt-disabled'), true);
  assert.equal(reduced.cardAnimations.length, 1);
  assert.equal(reduced.cardAnimations[0].options.duration, 420);

  // 3) Responde isReportRunning = false para o botão "Atualizar página do portal" do popup
  const resp = reduced.sendRuntimeMessage({ action: 'isReportRunning' });
  assert.equal(resp && resp.running, false);
});

test('ssoModernizer — SSO/Odin de HMG usa chave própria (xtEnabledSsoHmg), independente da produção', () => {
  const hmg = createSsoHarness({ hostname: 'sso-interno-hmg.tse.jus.br', cachedLocal: 'true', storageEnabled: true });
  assert.equal(hmg.window.JEPessoasSsoModernizer.getActiveStorageKey(), 'xtEnabledSsoHmg');
  assert.equal(hmg.bodyEl.classList.contains('je-xt-enabled'), true);

  // Mudança na chave de produção NÃO afeta a aba de HMG
  hmg.triggerStorageChange(false, 'xtEnabledSso');
  assert.equal(hmg.bodyEl.classList.contains('je-xt-enabled'), true);

  // Mudança na chave de HMG desliga a aba de HMG
  hmg.triggerStorageChange(false, 'xtEnabledSsoHmg');
  assert.equal(hmg.bodyEl.classList.contains('je-xt-disabled'), true);
  assert.equal(hmg.localData.get('je_xt_sso_hmg_enabled'), 'false');

  // Clique no toggle persiste só na chave de HMG
  const btn = hmg.elementsById.get('je-theme-toggle-floating');
  btn.listeners.click({ type: 'click', preventDefault() {}, stopPropagation() {} });
  assert.equal(hmg.storageData.xtEnabledSsoHmg, true);

  const prd = createSsoHarness({ hostname: 'sso.tse.jus.br' });
  assert.equal(prd.window.JEPessoasSsoModernizer.getActiveStorageKey(), 'xtEnabledSso');
});

test('sso.css — título acima do card fica na frente do Glow e o halo respira com amplitude visível', () => {
  assert.match(ssoCssCode, /div\.content > \.sistema-cliente \{[^}]*z-index:\s*5/);
  assert.match(ssoCssCode, /div\.content > div\.box-form-center \{\s*position: relative;\s*z-index: 1;/);
  assert.match(ssoCssCode, /animation: jeSsoCardGlowPulse 3s ease-in-out infinite/);
});

test('sso.css — centraliza o layout, desloca o toggle sob .topo e aplica o Glow azul do TSE XT em div.content > div.box-form', () => {
  assert.match(ssoCssCode, /body\.je-xt-sso\.je-xt-enabled div\.content > div\.box-form/);
  assert.match(ssoCssCode, /min-width:\s*0;/);
  assert.match(ssoCssCode, /align-items:\s*safe center\s*!important/);
  assert.match(ssoCssCode, /jeSsoCardGlowPulse/);
  assert.match(ssoCssCode, /body\.je-xt-sso:has\(> \.topo\) #je-persistent-toggle-bar/);
  assert.match(ssoCssCode, /@media \(max-width: 860px\)/);
  assert.match(ssoCssCode, /@media \(max-width: 640px\)/);
});
