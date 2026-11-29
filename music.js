(() => {
  const audio = document.createElement('audio');
  audio.src = 'assets/wedding-music.mp3?v=39';
  audio.preload = 'metadata';
  audio.volume = 0.7;
  audio.loop = true;
  audio.id = 'wedding-music';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'music-toggle';
  button.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path></path></svg><span>Taylor Swift - Lover</span>';
  const icon = button.querySelector('path');
  const update = () => {
    const playing = !audio.paused && !audio.ended;
    icon.setAttribute('d', playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 3v18l15-9Z');
    button.setAttribute('aria-label', playing ? '음악 일시정지' : '음악 재생');
    button.title = playing ? '음악 일시정지' : '음악 재생';
    button.setAttribute('aria-pressed', String(playing));
  };
  button.addEventListener('click', () => {
    if (!audio.paused) { audio.pause(); return; }
    audio.play().catch(() => {
      update();
      if (audio.error && typeof notify === 'function') notify('음악을 불러오지 못했습니다. 잠시 후 다시 눌러 주세요.');
    });
  });
  ['play', 'pause', 'ended', 'error'].forEach(event => audio.addEventListener(event, update));
  document.body.append(audio, button);
  update();
  audio.play().catch(update);
})();
