// Ask the parent to wrap the third popup around its current question or answer.
(() => {
  if (window.self === window.top) return;
  const main = document.querySelector('main');
  const content = document.querySelector('.scratch-content');
  let pending;
  let lastHeight = 0;
  function measure() {
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(() => {
      const style = getComputedStyle(main);
      const height = Math.ceil(content.offsetHeight + parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) + 12);
      if (height === lastHeight) return;
      lastHeight = height;
      window.parent.postMessage({ type: 'coupon-resize', height }, location.protocol === 'file:' ? '*' : location.origin);
    });
  }
  const observer = new ResizeObserver(measure);
  observer.observe(content);
  observer.observe(main);
  measure();
})();
