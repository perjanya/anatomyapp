(() => {
  const selector = document.getElementById('video-display');
  if (!selector) return;
  const key = 'anatomy-thorax-video-display';
  let preference = 'embedded';
  try {
    if (localStorage.getItem(key) === 'links') preference = 'links';
  } catch (_) {
    // The display control also works when browser storage is unavailable.
  }
  function applyPreference(value) {
    document.querySelectorAll('.drawing-video .video-container').forEach(container => {
      const iframe = container.querySelector('iframe');
      container.hidden = value === 'links';
      if (value === 'links') iframe.removeAttribute('src');
      else if (!iframe.hasAttribute('src')) iframe.src = iframe.dataset.src;
    });
  }
  selector.value = preference;
  applyPreference(preference);
  selector.addEventListener('change', () => {
    applyPreference(selector.value);
    try { localStorage.setItem(key, selector.value); } catch (_) {}
  });
})();
