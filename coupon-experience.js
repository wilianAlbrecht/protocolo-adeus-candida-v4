// Personalize the coupon and preserve campaign parameters on its checkout link.
(() => {
  const feelingText = document.querySelector('[data-redirect-feeling]');
  if (feelingText) {
    try {
      const feeling = sessionStorage.getItem('candidaRedirectFeeling');
      if (feeling) feelingText.textContent = `se sentir ${feeling}`;
    } catch {}
  }
  const button = document.querySelector('.apply-coupon');
  const destination = new URL(button.href);
  for (const [key, value] of new URLSearchParams(location.search)) {
    if (!['debug', 'etapa', 'popup', 'v'].includes(key)) destination.searchParams.set(key, value);
  }
  button.href = destination.href;
})();
