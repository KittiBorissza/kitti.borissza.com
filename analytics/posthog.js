/* Explicit, consent-gated public-site events via PostHog Capture API.
   No SDK, automatic tracking, form access or persistent visitor IDs. */
(() => {
  'use strict';
  const config = window.PublicAnalyticsConfig;
  // Every site must explicitly set its own EU project, host and privacy notice.
  if (!config || config.enabled !== true ||
      !/^phc_[A-Za-z0-9_-]+$/.test(config.projectToken || '') ||
      config.apiHost !== 'https://eu.i.posthog.com' ||
      !/^[a-z0-9][a-z0-9_-]{0,63}$/.test(config.site || '') ||
      typeof config.privacyPath !== 'string' ||
      !/^\/(?!\/)[a-zA-Z0-9_./-]+$/.test(config.privacyPath) ||
      !config.pages || !Array.isArray(config.events)) return;

  const endpoint = config.apiHost + '/i/v0/e/';
  const token = config.projectToken;
  const site = config.site;
  const host = config.productionHost;
  const privacyPath = config.privacyPath;
  const privacyAnchors = config.privacyAnchors === true;
  const pages = Object.freeze({ ...config.pages });
  // Application pages are a separate exact allowlist with a separate consent.
  // Never infer eligibility from a URL prefix, query, hash, or referrer.
  const applicationPages = Object.freeze(Object.fromEntries(
    Object.entries(config.applicationPages || {}).map(([route, value]) =>
      [route, Object.freeze({ ...value })])));
  const validLabel = value => typeof value === 'string' &&
    /^[a-z0-9][a-z0-9_/-]{0,99}$/.test(value);
  function classify() {
    const route = location.pathname;
    const noindex = [...document.querySelectorAll('meta[name="robots" i],meta[name="googlebot" i]')]
      .some(meta => /\b(?:noindex|none)\b/i.test(meta.content));
    if (Object.hasOwn(applicationPages, route)) {
      const entry = applicationPages[route];
      if (!noindex || Object.hasOwn(pages, route) ||
          !validLabel(entry.application) || !validLabel(entry.page)) return null;
      return { page: entry.page, application: entry.application };
    }
    if (noindex || !Object.hasOwn(pages, route) || !validLabel(pages[route])) return null;
    return { page: pages[route], application: null };
  }
  const allowed = new Set(config.events.filter(event =>
    typeof event === 'string' && /^[a-z][a-z0-9_]{0,63}$/.test(event)));

  function eligible() {
    return location.protocol === 'https:' && location.host === host &&
      navigator.globalPrivacyControl !== true &&
      navigator.doNotTrack !== '1' && window.doNotTrack !== '1';
  }
  if (!eligible()) return;
  const initialPage = classify();
  if (!initialPage) return;
  const { page, application } = initialPage; // Fixed labels, not URLs.
  const key = 'public-analytics-consent-v1:' + site + (application ? ':application' : '');
  const maxAge = 180 * 24 * 60 * 60 * 1000;
  let pageId = null;
  let viewSent = false;
  let blocked = false;

  function choice() {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value && (value.allow === true || value.allow === false) &&
        Number.isFinite(value.until) && value.until > Date.now() ? value.allow : null;
    } catch { return null; }
  }

  function capture(event) {
    // No properties argument: callers cannot attach arbitrary user data.
    const now = classify();
    if (blocked || !eligible() || !now || now.page !== page || now.application !== application ||
        !allowed.has(event) || choice() !== true ||
        (application ? event !== 'application_page_view' : event === 'application_page_view')) return false;
    try {
      pageId ||= crypto.randomUUID(); // Memory only, reset on each page load.
      const body = JSON.stringify({
        api_key: token,
        event,
        distinct_id: pageId,
        properties: {
          site,
          page,
          ...(application ? { application } : {}),
          $process_person_profile: false,
          $geoip_disable: true
        }
      });
      // No referrer, credentials or retry queue; do not delay navigation.
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
        credentials: 'omit',
        referrerPolicy: 'no-referrer'
      }).catch(() => {});
      return true; // Attempted, not a delivery confirmation.
    } catch { return false; }
  }

  // No external capture method on applications: only the internal one-time view.
  if (!application) window.PublicAnalytics = Object.freeze({ capture });

  function sendView() {
    if (!viewSent && capture(application ? 'application_page_view' : 'public_page_view')) viewSent = true;
  }

  function trackLink(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    if (event.type === 'click' && event.button !== 0) return;
    const target = event.target instanceof Element ?
      event.target.closest('a[data-analytics-event]') : null;
    if (target) capture(target.dataset.analyticsEvent);
  }
  if (!application) {
    document.addEventListener('click', trackLink, true);
    document.addEventListener('auxclick', trackLink, true);
  }

  const hu = document.documentElement.lang.toLowerCase().startsWith('hu');
  const copy = hu ? {
    title: 'Opcionális látogatottságmérés',
    description: application ? 'A PostHog EU segítségével azt mérjük, hogy melyik állásjelentkezési anyagot tekintették meg. Nem azonosítjuk a látogatót, és nem mérjük a kattintásait vagy a beírt szöveget. A hálózati kérés során az IP-cím technikailag látható. A döntésed később módosíthatod.' : 'A PostHog EU segítségével a nyilvános oldalak megtekintését és néhány gombnyomást mérjük. Nem küldünk beírt szöveget, teljes URL-t vagy tartós látogatóazonosítót. A hálózati kérés során az IP-cím technikailag látható. A döntésed később módosíthatod.',
    allow: 'Engedélyezem', deny: 'Nem kérem', settings: 'Mérési beállítások',
    on: 'A mérés engedélyezve.', off: 'A mérés kikapcsolva.', error: 'A beállítást nem sikerült menteni; ezen az oldalon a mérés kikapcsolva.',
    privacy: 'Részletes adatkezelési tájékoztató'
  } : {
    title: 'Optional website analytics',
    description: application ? 'PostHog EU counts views of these application materials. We do not identify visitors or track their clicks or entered text. The network request necessarily exposes an IP address. You can change your choice later.' : 'PostHog EU counts views of public pages and selected actions. No entered text, full URLs or persistent visitor IDs are sent. The network request necessarily exposes an IP address. You can change your choice later.',
    allow: 'Allow', deny: 'No thanks', settings: 'Analytics settings',
    on: 'Analytics allowed.', off: 'Analytics off.', error: 'Preference could not be saved; analytics remains off on this page.',
    privacy: 'Analytics privacy notice'
  };
  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  const panel = element('section', '', 'pa-panel');
  panel.id = 'pa-panel';
  panel.setAttribute('aria-label', copy.title);
  const title = element('strong', copy.title);
  const description = element('p', copy.description);
  const privacy = element('a', copy.privacy);
  privacy.href = privacyPath + (privacyAnchors ? (hu ? '#hu' : '#en') : '');
  privacy.target = '_blank';
  privacy.rel = 'noopener noreferrer';
  const actions = element('div', '', 'pa-actions');
  const yes = element('button', copy.allow);
  const no = element('button', copy.deny);
  yes.type = no.type = 'button';
  yes.dataset.analyticsChoice = 'allow';
  no.dataset.analyticsChoice = 'deny';
  actions.append(no, yes);
  const status = element('p', '', 'pa-status');
  status.setAttribute('role', 'status');
  panel.append(title, description, privacy, actions);
  const controls = element('div', '', 'pa-controls');
  const settings = element('button', copy.settings);
  settings.type = 'button';
  settings.setAttribute('aria-controls', panel.id);
  const notice = element('a', copy.privacy);
  notice.href = privacy.href;
  notice.target = '_blank';
  notice.rel = 'noopener noreferrer';
  controls.append(settings, status, notice);
  document.body.append(controls, panel);

  function show(visible) {
    panel.hidden = !visible;
    settings.setAttribute('aria-expanded', String(visible));
  }
  // Also keep an in-memory denial in case storage fails or is revoked.
  function refresh() {
    if (choice() !== true) pageId = null;
    status.textContent = !blocked && choice() === true ? copy.on : copy.off;
    show(choice() === null && !blocked);
  }

  function save(allow) {
    blocked = !allow;
    if (!allow) pageId = null;
    try { localStorage.setItem(key, JSON.stringify({ allow, until: Date.now() + maxAge })); }
    catch {
      blocked = true;
      if (!allow) { try { localStorage.removeItem(key); } catch {} }
      status.textContent = copy.error;
      show(false);
      return;
    }
    blocked = false;
    status.textContent = allow ? copy.on : copy.off;
    show(false);
    if (allow) sendView();
  }
  // Keep the consent check local as well as storage-based.
  // This guard matters when a denial cannot be written to localStorage.
  yes.addEventListener('click', () => save(true));
  no.addEventListener('click', () => save(false));
  settings.addEventListener('click', () => {
    show(panel.hidden);
    if (!panel.hidden) no.focus();
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      refresh();
      sendView();
    }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) { refresh(); sendView(); }
  });

  refresh();
  sendView();
})();
