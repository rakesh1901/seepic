/**
 * seepic — Provenance Hover (Signature Move)
 *
 * Reads data-provenance-json from product elements and renders a floating
 * card on hover/tap. Bespoke interaction, not an engine parameter.
 */

(function () {
  'use strict';

  const card = document.getElementById('provenanceCard');
  if (!card) return;

  const fields = {
    species: document.getElementById('provSpecies'),
    vessel: document.getElementById('provVessel'),
    captain: document.getElementById('provCaptain'),
    coords: document.getElementById('provCoords'),
    date: document.getElementById('provDate'),
    temp: document.getElementById('provTemp'),
    method: document.getElementById('provMethod'),
  };

  let currentTarget = null;
  let hideTimer = null;
  let isVisible = false;
  const HIDE_DELAY = 150;

  function parseProvenance(el) {
    const attr = el.getAttribute('data-provenance-json');
    if (!attr) return null;
    try {
      return JSON.parse(attr);
    } catch (e) {
      console.warn('[provenance] Invalid JSON on', el, e);
      return null;
    }
  }

  function formatTemp(c) {
    return typeof c === 'number' ? `${c.toFixed(1)}°C` : String(c);
  }

  function formatDate(d) {
    return String(d);
  }

  function populateCard(data) {
    if (!data) return;
    fields.species.textContent = data.species || '—';
    fields.vessel.textContent = data.vessel || '—';
    fields.captain.textContent = data.captain || '—';
    fields.coords.textContent = data.coordinates || '—';
    fields.date.textContent = formatDate(data.date);
    fields.temp.textContent = formatTemp(data.tempC);
    fields.method.textContent = data.method || '—';
  }

  function positionCard(clientX, clientY) {
    const rect = card.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const gap = 16;

    let left = clientX + gap;
    let top = clientY - rect.height / 2;

    if (left + rect.width + gap > vw) {
      left = clientX - rect.width - gap;
    }
    if (left < gap) left = gap;

    if (top < gap) top = gap;
    if (top + rect.height + gap > vh) top = vh - rect.height - gap;

    card.style.left = `${left}px`;
    card.style.top = `${top}px`;
  }

  function showCard(clientX, clientY) {
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
    populateCard(currentTarget);
    positionCard(clientX, clientY);
    card.classList.add('visible');
    card.setAttribute('aria-hidden', 'false');
    isVisible = true;
  }

  function hideCard() {
    if (!isVisible) return;
    card.classList.remove('visible');
    card.setAttribute('aria-hidden', 'true');
    currentTarget = null;
    isVisible = false;
  }

  function scheduleHide() {
    if (hideTimer) return;
    hideTimer = setTimeout(() => {
      hideTimer = null;
      hideCard();
    }, HIDE_DELAY);
  }

  function onPointerMove(e) {
    if (!currentTarget) return;
    if (isVisible) positionCard(e.clientX, e.clientY);
  }

  function onPointerEnter(e) {
    const target = e.target.closest('[data-provenance-json]');
    if (!target) return;
    currentTarget = parseProvenance(target);
    if (!currentTarget) return;
    showCard(e.clientX, e.clientY);
  }

  function onPointerLeave(e) {
    const related = e.relatedTarget;
    if (related && (related === card || card.contains(related))) return;
    if (e.target.closest('[data-provenance-json]')) {
      scheduleHide();
    }
  }

  function onCardEnter() {
    if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
  }

  function onCardLeave() {
    scheduleHide();
  }

  function onTouchStart(e) {
    const target = e.target.closest('[data-provenance-json]');
    if (!target) return;
    currentTarget = parseProvenance(target);
    if (!currentTarget) return;
    const touch = e.touches[0];
    showCard(touch.clientX, touch.clientY);
    e.preventDefault();
  }

  function onTouchMove(e) {
    if (!isVisible || !currentTarget) return;
    const touch = e.touches[0];
    positionCard(touch.clientX, touch.clientY);
  }

  function onDocumentTouchStart(e) {
    if (isVisible && !e.target.closest('[data-provenance-json]') && !card.contains(e.target)) {
      hideCard();
    }
  }

  function onResize() {
    if (isVisible && currentTarget) {
      const rect = card.getBoundingClientRect();
      positionCard(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
  }

  function init() {
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerenter', onPointerEnter, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });
    card.addEventListener('pointerenter', onCardEnter, { passive: true });
    card.addEventListener('pointerleave', onCardLeave, { passive: true });

    document.addEventListener('touchstart', onTouchStart, { passive: false });
    document.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('touchstart', onDocumentTouchStart, { passive: true });

    window.addEventListener('resize', onResize, { passive: true });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      card.style.transition = 'opacity 120ms var(--sc-ease-out)';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();