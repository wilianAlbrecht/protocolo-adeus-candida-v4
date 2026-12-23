// Standalone coupon pages advance once on Back; embedded pages use the offer controller.
(() => {
  if (window.self !== window.top) return;
  const destination = new URL(document.currentScript.dataset.next, location.href);
  destination.search = location.search;
  const key = 'candidaNextCoupon';
  function prepare() {
    if (window.couponFlowFinished?.() || history.state?.[key]) return;
    const state = { ...history.state };
    history.replaceState({ ...state, [key]: 'base' }, '', location.href);
    history.pushState({ ...state, [key]: 'guard' }, '', location.href);
  }
  window.addEventListener('popstate', event => {
    if (event.state?.[key] === 'base') location.replace(destination.href);
  });
  for (const type of ['pointerup', 'click', 'keydown']) {
    window.addEventListener(type, event => { if (event.isTrusted) prepare(); }, { capture: true, passive: true });
  }
  if (navigator.userActivation?.hasBeenActive) prepare();
})();
