type SupportedLang = 'en' | 'id';

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          options: {
            pageLanguage: string;
            includedLanguages?: string;
            autoDisplay?: boolean;
          },
          elementId: string
        ) => unknown;
      };
    };
  }
}

const GOOGLE_TRANSLATE_CONTAINER_ID = 'google_translate_element';
const GOOGLE_TRANSLATE_SCRIPT_ID = 'google-translate-widget-script';

let domGuardInstalled = false;
let widgetPromise: Promise<HTMLSelectElement | null> | null = null;
let pendingReloadTimer: number | null = null;

/**
 * Prevents React reconciler NotFoundError crashes when Google Translate wraps
 * bare text nodes in <font> elements.
 */
export function installReactTranslateDomGuard(): void {
  if (domGuardInstalled || typeof Node === 'undefined' || !Node.prototype) return;
  domGuardInstalled = true;

  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(child: T): T {
    if (child && child.parentNode !== this) {
      let outerFont: Node | null = null;
      let cursor: Node | null = child.parentNode;
      while (cursor && cursor !== this) {
        if (cursor.nodeName === 'FONT') {
          outerFont = cursor;
        }
        cursor = cursor.parentNode;
      }
      if (cursor === this && child.parentNode) {
        try {
          originalRemoveChild.call(child.parentNode, child);
          if (
            outerFont &&
            outerFont.parentNode === this &&
            !(outerFont.textContent ?? '').trim()
          ) {
            originalRemoveChild.call(this, outerFont);
          }
        } catch {
        }
      }
      return child;
    }
    return originalRemoveChild.call(this, child) as T;
  };

  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(
    newNode: T,
    referenceNode: Node | null
  ): T {
    if (referenceNode && referenceNode.parentNode !== this) {
      let anchor: Node | null = referenceNode;
      while (anchor && anchor.parentNode !== this && anchor.parentNode?.nodeName === 'FONT') {
        anchor = anchor.parentNode;
      }
      if (anchor && anchor.parentNode === this) {
        return originalInsertBefore.call(this, newNode, anchor) as T;
      }
      return newNode;
    }
    return originalInsertBefore.call(this, newNode, referenceNode) as T;
  };
}

function getCookieDomainVariants(): string[] {
  if (typeof window === 'undefined') return [];
  const host = window.location.hostname;
  if (!host || host === 'localhost' || /^(\d{1,3}\.){3}\d{1,3}$/.test(host)) {
    return [];
  }
  const domains = new Set<string>([host, `.${host}`]);
  const parts = host.split('.');
  if (parts.length >= 2) {
    domains.add(`.${parts.slice(-2).join('.')}`);
  }
  return Array.from(domains);
}

function setGoogTransCookie(value: string): void {
  if (typeof document === 'undefined') return;
  document.cookie = `googtrans=${value}; path=/; SameSite=Lax`;
  for (const domain of getCookieDomainVariants()) {
    document.cookie = `googtrans=${value}; path=/; domain=${domain}; SameSite=Lax`;
  }
}

function clearGoogleTranslateCookie(): void {
  if (typeof document === 'undefined') return;
  const expired = 'expires=Thu, 01 Jan 1970 00:00:00 GMT';
  document.cookie = `googtrans=; ${expired}; path=/`;
  for (const domain of getCookieDomainVariants()) {
    document.cookie = `googtrans=; ${expired}; path=/; domain=${domain}`;
  }
}

function ensureWidgetContainer(): HTMLElement | null {
  if (typeof document === 'undefined' || !document.body) return null;
  let container = document.getElementById(GOOGLE_TRANSLATE_CONTAINER_ID);
  if (!container) {
    container = document.createElement('div');
    container.id = GOOGLE_TRANSLATE_CONTAINER_ID;
    container.className = 'notranslate skiptranslate';
    container.setAttribute('translate', 'no');
    container.setAttribute('aria-hidden', 'true');
    container.style.position = 'fixed';
    container.style.top = '-9999px';
    container.style.left = '-9999px';
    container.style.width = '1px';
    container.style.height = '1px';
    container.style.overflow = 'hidden';
    container.style.opacity = '0';
    container.style.pointerEvents = 'none';
    document.body.appendChild(container);
  }
  return container;
}

function getComboElement(): HTMLSelectElement | null {
  if (typeof document === 'undefined') return null;
  return document.querySelector<HTMLSelectElement>('select.goog-te-combo');
}

function waitForComboElement(timeoutMs = 7000): Promise<HTMLSelectElement | null> {
  return new Promise((resolve) => {
    const existing = getComboElement();
    if (existing) {
      resolve(existing);
      return;
    }
    const start = Date.now();
    const timer = window.setInterval(() => {
      const found = getComboElement();
      if (found) {
        window.clearInterval(timer);
        resolve(found);
        return;
      }
      if (Date.now() - start >= timeoutMs) {
        window.clearInterval(timer);
        resolve(null);
      }
    }, 120);
  });
}

function ensureGoogleTranslateReady(): Promise<HTMLSelectElement | null> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.resolve(null);
  }

  const existingCombo = getComboElement();
  if (existingCombo) {
    return Promise.resolve(existingCombo);
  }

  if (widgetPromise) {
    return widgetPromise;
  }

  ensureWidgetContainer();

  widgetPromise = new Promise<HTMLSelectElement | null>((resolve) => {
    let settled = false;
    const finish = (el: HTMLSelectElement | null) => {
      if (settled) return;
      settled = true;
      if (!el) {
        widgetPromise = null;
      }
      resolve(el);
    };

    const initWidget = () => {
      try {
        if (window.google?.translate?.TranslateElement && !getComboElement()) {
          new window.google.translate.TranslateElement(
            {
              pageLanguage: 'en',
              includedLanguages: 'en,id',
              autoDisplay: false,
            },
            GOOGLE_TRANSLATE_CONTAINER_ID
          );
        }
      } catch {
      }
      void waitForComboElement(7000).then(finish);
    };

    window.googleTranslateElementInit = initWidget;

    if (window.google?.translate?.TranslateElement) {
      initWidget();
      return;
    }

    const existingScript = document.getElementById(GOOGLE_TRANSLATE_SCRIPT_ID) as HTMLScriptElement | null;
    if (existingScript) {
      void waitForComboElement(7000).then(finish);
      return;
    }

    const script = document.createElement('script');
    script.id = GOOGLE_TRANSLATE_SCRIPT_ID;
    script.src =
      'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    script.onerror = () => finish(null);
    document.head.appendChild(script);
  });

  return widgetPromise;
}

function isPageGoogleTranslated(): boolean {
  if (typeof document === 'undefined') return false;
  const html = document.documentElement;
  if (
    html.classList.contains('translated-ltr') ||
    html.classList.contains('translated-rtl')
  ) {
    return true;
  }
  const combo = getComboElement();
  if (combo && combo.value && combo.value !== 'en') {
    return true;
  }
  return false;
}

function triggerComboChange(combo: HTMLSelectElement, targetValue: string): void {
  combo.value = targetValue;
  combo.dispatchEvent(new Event('change', { bubbles: true }));
}

function tryClickGoogleRestoreButton(): boolean {
  try {
    const frames = document.querySelectorAll<HTMLIFrameElement>(
      'iframe.goog-te-banner-frame, iframe.VIpgJd-ZVi9od-ORHb-OEVmcd'
    );
    for (const frame of Array.from(frames)) {
      const doc = frame.contentDocument;
      if (!doc) continue;
      const restoreBtn = doc.querySelector<HTMLButtonElement>(
        'button[id*="restore"], button[id*="close"]'
      );
      if (restoreBtn) {
        restoreBtn.click();
        return true;
      }
    }
  } catch {
  }
  return false;
}

const BLOCK_TAGS = new Set([
  'ADDRESS', 'ARTICLE', 'ASIDE', 'BLOCKQUOTE', 'BR', 'BUTTON', 'DD', 'DETAILS',
  'DIALOG', 'DIV', 'DL', 'DT', 'FIELDSET', 'FIGCAPTION', 'FIGURE', 'FOOTER',
  'FORM', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'HEADER', 'HGROUP', 'HR',
  'INPUT', 'LI', 'MAIN', 'NAV', 'OL', 'P', 'PRE', 'SECTION', 'SELECT',
  'SUMMARY', 'SVG', 'TABLE', 'TBODY', 'TD', 'TEXTAREA', 'TFOOT', 'TH',
  'THEAD', 'TR', 'UL',
]);

const NO_SPACE_BEFORE_RE = /[\s([{'"‘“«\-–—/=×·±<>≤≥~≈^_#$§]/;
const NO_SPACE_AFTER_RE = /[\s.,;:!?)\]}'"’”»\-–—/°%‰^_]/;

let spacingObserver: MutationObserver | null = null;
let spacingRafId = 0;
let spacingDebounceTimer: number | null = null;

function isInlineElement(node: Node): node is HTMLElement {
  if (node.nodeType !== Node.ELEMENT_NODE) return false;
  const el = node as HTMLElement;
  if (BLOCK_TAGS.has(el.tagName)) return false;
  const display = window.getComputedStyle(el).display;
  return display === 'inline' || display === 'contents';
}

function getAdjacentEdge(
  el: HTMLElement,
  dir: 'prev' | 'next'
): { char: string; isInlineMath: boolean } | null {
  let current: Node | null = el;

  while (current) {
    let sibling: Node | null =
      dir === 'prev' ? current.previousSibling : current.nextSibling;

    while (sibling) {
      if (sibling.nodeType === Node.TEXT_NODE) {
        const text = sibling.textContent ?? '';
        if (text.length > 0) {
          return {
            char: dir === 'prev' ? text[text.length - 1] : text[0],
            isInlineMath: false,
          };
        }
      } else if (sibling.nodeType === Node.ELEMENT_NODE) {
        const sibEl = sibling as HTMLElement;
        if (BLOCK_TAGS.has(sibEl.tagName)) return null;
        const text = sibEl.textContent ?? '';
        if (text.length > 0) {
          return {
            char: dir === 'prev' ? text[text.length - 1] : text[0],
            isInlineMath: sibEl.classList.contains('katex-inline'),
          };
        }
      }
      sibling = dir === 'prev' ? sibling.previousSibling : sibling.nextSibling;
    }

    const parent: Node | null = current.parentNode;
    if (!parent || !isInlineElement(parent)) {
      return null;
    }
    current = parent;
  }

  return null;
}

function syncInlineMathSpacing(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const mathEls = document.querySelectorAll<HTMLElement>('.katex-inline');

  for (const el of Array.from(mathEls)) {
    const parent = el.parentElement;
    if (!parent || parent.closest('.notranslate')) {
      delete el.dataset.gtSpaceBefore;
      delete el.dataset.gtSpaceAfter;
      continue;
    }

    const parentDisplay = window.getComputedStyle(parent).display;
    if (
      parentDisplay === 'flex' ||
      parentDisplay === 'inline-flex' ||
      parentDisplay === 'grid' ||
      parentDisplay === 'inline-grid'
    ) {
      delete el.dataset.gtSpaceBefore;
      delete el.dataset.gtSpaceAfter;
      continue;
    }

    const prev = getAdjacentEdge(el, 'prev');
    if (prev && !NO_SPACE_BEFORE_RE.test(prev.char)) {
      el.dataset.gtSpaceBefore = '1';
    } else {
      delete el.dataset.gtSpaceBefore;
    }

    const next = getAdjacentEdge(el, 'next');
    if (next && !next.isInlineMath && !NO_SPACE_AFTER_RE.test(next.char)) {
      el.dataset.gtSpaceAfter = '1';
    } else {
      delete el.dataset.gtSpaceAfter;
    }
  }
}

function scheduleInlineMathSpacingSync(): void {
  if (typeof window === 'undefined') return;
  if (spacingDebounceTimer !== null) {
    window.clearTimeout(spacingDebounceTimer);
  }
  spacingDebounceTimer = window.setTimeout(() => {
    spacingDebounceTimer = null;
    if (spacingRafId) {
      window.cancelAnimationFrame(spacingRafId);
    }
    spacingRafId = window.requestAnimationFrame(() => {
      spacingRafId = 0;
      syncInlineMathSpacing();
    });
  }, 50);
}

function startInlineMathSpacingSync(): void {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
  scheduleInlineMathSpacingSync();
  if (spacingObserver) return;

  spacingObserver = new MutationObserver(() => {
    scheduleInlineMathSpacingSync();
  });
  spacingObserver.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
  });
}

function stopInlineMathSpacingSync(): void {
  if (spacingObserver) {
    spacingObserver.disconnect();
    spacingObserver = null;
  }
  if (spacingDebounceTimer !== null) {
    window.clearTimeout(spacingDebounceTimer);
    spacingDebounceTimer = null;
  }
  if (spacingRafId) {
    window.cancelAnimationFrame(spacingRafId);
    spacingRafId = 0;
  }
  if (typeof document !== 'undefined') {
    for (const el of Array.from(document.querySelectorAll<HTMLElement>('.katex-inline'))) {
      delete el.dataset.gtSpaceBefore;
      delete el.dataset.gtSpaceAfter;
    }
  }
}

export async function applyGoogleTranslateLanguage(lang: SupportedLang): Promise<void> {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  if (pendingReloadTimer !== null) {
    window.clearTimeout(pendingReloadTimer);
    pendingReloadTimer = null;
  }

  if (lang === 'id') {
    startInlineMathSpacingSync();
    setGoogTransCookie('/en/id');
    const combo = await ensureGoogleTranslateReady();
    if (!combo) return;

    if (combo.value !== 'id' || !document.documentElement.classList.contains('translated-ltr')) {
      triggerComboChange(combo, 'id');
      window.setTimeout(() => {
        const latestCombo = getComboElement();
        if (
          latestCombo &&
          !document.documentElement.classList.contains('translated-ltr') &&
          document.documentElement.dataset.lang === 'id'
        ) {
          triggerComboChange(latestCombo, 'id');
        }
        scheduleInlineMathSpacingSync();
      }, 350);
    }
    return;
  }

  // Switching back to English
  stopInlineMathSpacingSync();
  clearGoogleTranslateCookie();

  if (!isPageGoogleTranslated()) {
    return;
  }

  const restoredViaBanner = tryClickGoogleRestoreButton();
  if (!restoredViaBanner) {
    const combo = getComboElement();
    if (combo) {
      triggerComboChange(combo, 'en');
    }
  }

  // If Google Translate did not cleanly unwrap the page in place, reload once
  // with the cleared cookie so the original English DOM is restored cleanly.
  pendingReloadTimer = window.setTimeout(() => {
    pendingReloadTimer = null;
    if (document.documentElement.dataset.lang === 'en' && isPageGoogleTranslated()) {
      clearGoogleTranslateCookie();
      window.location.reload();
    }
  }, 260);
}
