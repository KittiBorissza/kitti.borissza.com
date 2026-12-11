(() => {
  const section = document.querySelector('#toolset');
  if (!section) return;

  const track = section.querySelector('.toolset-track');
  const list = section.querySelector('.toolset-list');
  const toggle = section.querySelector('.toolset-toggle');
  const repeat = list.cloneNode(true);
  repeat.setAttribute('aria-hidden', 'true');
  track.append(repeat);
  const pixelsPerSecond = 42;
  section.style.setProperty('--toolset-duration', `${list.offsetWidth / pixelsPerSecond}s`);
  section.classList.add('is-moving');
  toggle.hidden = false;

  toggle.addEventListener('click', () => {
    const paused = section.classList.toggle('is-paused');
    toggle.setAttribute('aria-label', paused ? 'Play logos' : 'Pause logos');
    toggle.firstElementChild.textContent = paused ? '▶' : 'Ⅱ';
  });
})();
