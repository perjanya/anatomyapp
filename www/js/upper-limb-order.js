(() => {
  const list = document.getElementById('topic-list');
  if (!list) return;
  const buttons = [...document.querySelectorAll('[data-topic-order]')];
  const items = [...list.children];
  const storageKey = 'anatomy-upper-limb-topic-order';
  function apply(order) {
    list.dataset.order = order;
    const key = order === 'exam' ? 'examOrder' : 'bookOrder';
    list.append(...items.slice().sort((a, b) => Number(a.dataset[key]) - Number(b.dataset[key])));
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.topicOrder === order)));
    document.getElementById('order-description').textContent = order === 'exam'
      ? 'Exam order: frequently asked topics first, followed by less frequent and supplementary topics.'
      : 'Book order follows the chapter sequence.';
  }
  let saved = 'book';
  try { if (localStorage.getItem(storageKey) === 'exam') saved = 'exam'; } catch (_) {}
  apply(saved);
  buttons.forEach(button => button.addEventListener('click', () => {
    const order = button.dataset.topicOrder;
    apply(order);
    try { localStorage.setItem(storageKey, order); } catch (_) {}
  }));
})();
