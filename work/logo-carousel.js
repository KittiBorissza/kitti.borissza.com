// Enhance the swipeable logo lists with previous and next buttons.
for (const carousel of document.querySelectorAll('[data-logo-carousel]')) {
  const track = carousel.querySelector('.logo-track');
  const controls = carousel.querySelector('.logo-controls');
  const previous = controls.querySelector('[data-logo-step="-1"]');
  const next = controls.querySelector('[data-logo-step="1"]');

  function updateButtons() {
    previous.disabled = track.scrollLeft < 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    controls.hidden = track.scrollWidth <= track.clientWidth + 2;
  }

  controls.addEventListener('click', (event) => {
    const button = event.target.closest('[data-logo-step]');
    if (!button) return;
    const [first, second] = track.children;
    track.scrollBy({ left: (second.offsetLeft - first.offsetLeft) * Number(button.dataset.logoStep) });
  });
  track.addEventListener('scroll', updateButtons, { passive: true });
  new ResizeObserver(updateButtons).observe(track);
  updateButtons();
}
