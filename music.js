(() => {
  const audio = document.createElement('audio');
  audio.src = 'assets/wedding-music.mp3';
  audio.preload = 'metadata';
  audio.volume = 0.7;
  audio.loop = true;
  audio.id = 'wedding-music';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'music-toggle';
  button.textContent = '♪ Taylor Swift - Lover ♪';
  const update = () => {
    const playing = !audio.paused && !audio.ended;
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
