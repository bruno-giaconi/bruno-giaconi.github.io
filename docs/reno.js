(() => {
  const root = document.querySelector('.renov');
  if (!root) return;
  const compare = root.querySelector('.rv-compare');
  const range = compare.querySelector('input');
  const divider = compare.querySelector('.rv-divider');
  const update = () => {
    const val = Number(range.value);
    compare.style.setProperty('--split', val + '%');
    compare.querySelector('.rv-a').style.opacity = val < 15 ? 0 : 1;
    compare.querySelector('.rv-b').style.opacity = val > 85 ? 0 : 1;
    range.setAttribute('aria-valuetext', document.documentElement.lang === 'fr'
      ? val + ' % avant, ' + (100 - val) + ' % après'
      : val + '% before, ' + (100 - val) + '% after');
  };
  range.addEventListener('input', update);
  range.hidden = divider.hidden = root.querySelector('.rv-show figcaption span').hidden = false;
  compare.classList.add('is-ready');
  update();

  const players = [...root.querySelectorAll('.film video')];
  for (const video of players) {
    const btn = video.parentNode.querySelector('button');
    const time = video.parentNode.querySelector('.film-time');
    function cover() {
      video.controls = false;
      btn.hidden = time.hidden = false;
    }
    function reveal() {
      btn.hidden = time.hidden = true;
      video.controls = true;
    }
    btn.addEventListener('click', () => {
      reveal();
      video.focus({preventScroll:true});
      video.play().catch(reveal);
    });
    video.addEventListener('play', () => {
      reveal();
      for (const player of players) if (player !== video) player.pause();
    });
    video.addEventListener('ended', () => {
      const active = video === document.activeElement;
      video.load();
      cover();
      if (active) btn.focus({preventScroll:true});
    });
    video.addEventListener('error', reveal);
    cover();
  }
})();