(() => {
  const audio = document.createElement('audio');
  audio.src = 'assets/wedding-music.mp3';
  audio.preload = 'metadata';
  audio.volume = 0.7;
  audio.id = 'wedding-music';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'music-toggle';
  const playIcon = '<path d="m9 5 11 7-11 7Z"/>';
  const pauseIcon = '<path d="M8 5h3v14H8zM15 5h3v14h-3z"/>';
  const update = () => {
    const playing = !audio.paused && !audio.ended;
    button.innerHTML = '<svg width="20" height="20" viewBox="0 0 28 24" fill="currentColor" aria-hidden="true">' + (playing ? pauseIcon : playIcon) + '</svg>';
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
