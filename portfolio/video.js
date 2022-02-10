const video = () => {
  const videoPlayerContainer = document.querySelector('.video__player');
  const videoPlayer = document.querySelector('.player-video__window');
  const playPauseButtons = document.querySelectorAll('.controls-player-video__play, .video__button');
  const ranges = document.querySelectorAll('input[type="range"]');
  const progressRange = document.querySelector('.controls-player-video__progress');
  const volumeRange = document.querySelector('.controls-player-video__volume');
  const muteUnmuteButton = document.querySelector('.controls-player-video__sound');

  let hasVideoEverPlay = false;
  
  const toggleVideoPlay = () => {
    const isVideoPaused = videoPlayer.paused;

    if (isVideoPaused) {
      videoPlayer.play();
      toggleClassPlay();
    } else {
      videoPlayer.pause();
      toggleClassPlay();
    }

    if (!hasVideoEverPlay) {
      videoPlayerContainer.classList.add('active');

      hasVideoEverPlay = true;
    }
  };

  const toggleClassPlay = () => {
    playPauseButtons.forEach((playPauseButton) => playPauseButton.classList.toggle('play'));
  };

  const removeClassPlay = () => {
    playPauseButtons.forEach((playPauseButton) => playPauseButton.classList.remove('play'));
  }

  const updateRange = (e) => {
    const videoPlayerProperty = e.target.name;
    const videoPlayerValue = e.target.value;

    if (videoPlayerProperty === 'volume') {
      videoPlayer[videoPlayerProperty] = videoPlayerValue / 100;
    } else {
      videoPlayer[videoPlayerProperty] = videoPlayerValue;
    }
  };

  function updateRangeBackground() {
    const percent = this.value;

    this.style.background = `linear-gradient(to right, var(--colorGold) 0%, var(--colorGold) ${percent}%, var(--text-color) ${percent}%, var(--text-color) 100%)`;
  }

  const rewind = (e) => {
    const rewindTime = (e.offsetX / progressRange.offsetWidth) * videoPlayer.duration;

    videoPlayer.currentTime = rewindTime;
  };

  const toggleMuteClass = () => {
    muteUnmuteButton.classList.toggle('mute');
  };

  const toggleVideoSoundMute = () => {
    const isVideoSoundMuted = videoPlayer.muted;

    if (isVideoSoundMuted) {
      videoPlayer.muted = false;
      toggleMuteClass();
    } else {
      videoPlayer.muted = true;
      toggleMuteClass();
    }
  };

  const changeVolume = (e) => {
    if (e.target.value === '0') {
      videoPlayer.muted = true;
      muteUnmuteButton.classList.add('mute');
    } else {
      videoPlayer.muted = false;
      muteUnmuteButton.classList.remove('mute');
    }
  };

  const updateProgressRange = () => {
    const percent = Math.ceil((videoPlayer.currentTime / videoPlayer.duration) * 100);    

    progressRange.value = percent;
    progressRange.style.background = `linear-gradient(to right, var(--colorGold) 0%, var(--colorGold) ${percent}%, var(--text-color) ${percent}%, var(--text-color) 100%)`;
  };

  videoPlayer.addEventListener('click', toggleVideoPlay);
  playPauseButtons.forEach((playPauseButton) => playPauseButton.addEventListener('click', toggleVideoPlay));
  ranges.forEach((range) => range.addEventListener('change', updateRange));
  ranges.forEach((range) => range.addEventListener('mousemove', updateRange));
  ranges.forEach((range) => range.addEventListener('input', updateRangeBackground));
  videoPlayer.addEventListener('timeupdate', updateProgressRange);
  progressRange.addEventListener('click', rewind);
  muteUnmuteButton.addEventListener('click', toggleVideoSoundMute);
  videoPlayer.addEventListener('ended', removeClassPlay);
  volumeRange.addEventListener('input', changeVolume);
};

export default video;
