const vaporizeSelectBadge = () => {
  const spans = document.querySelectorAll('span');

  spans.forEach(span => {
    const text = span.textContent.trim().toUpperCase();
    if (text === 'SELECT') {
      span.remove();
    }
  });
};

vaporizeSelectBadge();

const layoutObserver = new MutationObserver(() => {
  vaporizeSelectBadge();
});

layoutObserver.observe(document.documentElement, {
  childList: true,
  subtree: true
});