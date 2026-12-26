// Fit both the unrevealed ticket and its checkout controls without scrolling.
(() => {
  const main = document.querySelector('main');
  const content = document.querySelector('.scratch-content, .fit-popup-content');
  let pending;
  function fit() {
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(() => {
      const style = getComputedStyle(main);
      const availableHeight = main.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      const availableWidth = main.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      // Leave room for the animated text and button at the peak of the pulse.
      const scale = Math.min(1, availableHeight / (content.offsetHeight + 8), availableWidth / (content.offsetWidth * 1.02));
      content.style.transform = `scale(${Math.max(0, scale)})`;
    });
  }
  const observer = new ResizeObserver(fit);
  observer.observe(main);
  observer.observe(content);
  window.visualViewport?.addEventListener('resize', fit);
  fit();
})();
