(() => {
  const selector = document.getElementById('video-display');
  if (!selector) return;
  const key = 'anatomy-lower-limb-video-display';
  if (location.protocol === 'file:') {
    document.querySelectorAll('.drawing-video .video-container').forEach(container => {
      container.hidden = true;
      container.querySelector('iframe').removeAttribute('src');
    });
    selector.value = 'links';
    selector.disabled = true;
    const notice = document.createElement('p');
    notice.textContent = 'Embedded videos need this page to be opened through a website or local web server. You can watch each demonstration using its YouTube link below.';
    selector.closest('.video-settings').after(notice);
    return;
  }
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

