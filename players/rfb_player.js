// This is a modified version of the music player
// used in the mod 1992: Ross for Boss.
class Song { 
  constructor(title, artist, coverLink, audioOrYouTube) {
    this.title = title;
    this.artist = artist;
    this.coverLink = coverLink;

    // detect and parse YouTube IDs, otherwise treat as a standard audio link
    const ytMatch = audioOrYouTube?.match(
      /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/))([\w-]{11})/
    );

    if (ytMatch) {
      this.youtubeId = ytMatch[1];
      this.audioLink = null;
    } else {
      this.youtubeId = null;
      this.audioLink = audioOrYouTube || null;
    }
  }

  getTitle() { return this.title; }
  getArtist() { return this.artist; }
  getCoverLink() { return this.coverLink; }
  getAudioLink() { return this.audioLink; }
  getYouTubeId() { return this.youtubeId; }
}

class Playlist {
  constructor() {
    this.songs = [];
    this.currentSongIndex = 0;
  }
  addSong(song) {
    this.songs.push(song);
  }
  getCurrentSong() {
    return this.songs[this.currentSongIndex];
  }
  playNext() {
    if (this.songs.length === 0) return;
    this.currentSongIndex = (this.currentSongIndex + 1) % this.songs.length;
  }
  playPrevious() {
    if (this.songs.length === 0) return;
    this.currentSongIndex = (this.currentSongIndex - 1 + this.songs.length) % this.songs.length;
  }
}

window.Playlist = Playlist;
window.Song = Song;

let playlist = null;
let isRepeat = false;

let ytApiReady = false;
let ytPlayer = null;
let ytPlayerReady = false;
let ytProgressTimer = null;
let ytAutoAdvancing = false;

// assets
const SVG_PREV = `<svg viewBox="0 0 32 28" width="22" height="22" fill="currentColor" style="transform: scaleX(-1);"><path d="M18.14 20.68c.365 0 .672-.107 1.038-.323l8.508-4.997c.623-.365.938-.814.938-1.37 0-.564-.307-.988-.938-1.361l-8.508-4.997c-.366-.216-.68-.324-1.046-.324-.73 0-1.337.556-1.337 1.569v4.773c-.108-.399-.406-.73-.904-1.021L7.382 7.632c-.357-.216-.672-.324-1.037-.324-.73 0-1.345.556-1.345 1.569v10.235c0 1.013.614 1.569 1.345 1.569.365 0 .68-.108 1.037-.324l8.509-4.997c.49-.29.796-.631.904-1.038v4.79c0 1.013.615 1.569 1.345 1.569z"/></svg>`;
const SVG_NEXT = `<svg viewBox="0 0 32 28" width="22" height="22" fill="currentColor"><path d="M18.14 20.68c.365 0 .672-.107 1.038-.323l8.508-4.997c.623-.365.938-.814.938-1.37 0-.564-.307-.988-.938-1.361l-8.508-4.997c-.366-.216-.68-.324-1.046-.324-.73 0-1.337.556-1.337 1.569v4.773c-.108-.399-.406-.73-.904-1.021L7.382 7.632c-.357-.216-.672-.324-1.037-.324-.73 0-1.345.556-1.345 1.569v10.235c0 1.013.614 1.569 1.345 1.569.365 0 .68-.108 1.037-.324l8.509-4.997c.49-.29.796-.631.904-1.038v4.79c0 1.013.615 1.569 1.345 1.569z"/></svg>`;
const SVG_PLAY = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
const SVG_PAUSE = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
const SVG_REPEAT = `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>`;

(function injectYouTubeAPI() {
  if (document.getElementById("yt-iframe-api")) return;
  const tag = document.createElement("script");
  tag.id = "yt-iframe-api";
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);
})();

window.onYouTubeIframeAPIReady = function () {
  ytApiReady = true;
};

const defaultSongs = [
  ["Life is a Highway", "Tom Cochrane", "https://file.garden/aaGBA-NNayasLE8D/tom.png", "https://audio.jukehost.co.uk/019fbfe6-1051-7138-84c6-b4b100863573"],
  ["Losing my Religion", "R.E.M", "https://file.garden/aaGBA-NNayasLE8D/vlOdhiu.jpeg", "https://audio.jukehost.co.uk/BMKNeb37K613H04f10FzDlWquhYTj9CR"],
  ["Rodeo", "Garth Brooks", "https://file.garden/aaGBA-NNayasLE8D/rodeo.png", "https://audio.jukehost.co.uk/019fbfeb-f28f-7150-8169-fc4762e85e75"],
  ["Into The Great Wide Open", "Tom Petty", "https://file.garden/aaGBA-NNayasLE8D/unnamed%20(1).png", "https://audio.jukehost.co.uk/019fbfee-189d-71fc-84d4-be8df808a021"],
  ["Walkin'", "Cleve Francis", "https://file.garden/aaGBA-NNayasLE8D/Walkin'.png", "https://audio.jukehost.co.uk/019fbfef-95cd-70c3-a9da-f5e5cba2fd5c"],
  ["Mystery of Life", "Johnny Cash", "https://file.garden/aaGBA-NNayasLE8D/unnamed%20(2).png", "https://audio.jukehost.co.uk/019fbff3-aeeb-72e3-91a0-d48e0f3b4037"],
  ["Hope of Deliverance", "Paul McCartney", "https://file.garden/aaGBA-NNayasLE8D/hope.png", "https://audio.jukehost.co.uk/019fc110-351d-71d4-ba62-28e26092cd10"]
];

function isYouTubeSong(song) {
  return !!song?.getYouTubeId?.();
}

function getScaledVolume(volumeStep) {
  const normalized = volumeStep / 9;
  return Math.pow(normalized, 3);
}

function formatTime(seconds) {
  if (!seconds || isNaN(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function updateTimeDisplays() {
  const timeEl = document.getElementById("time-display");
  const totalEl = document.getElementById("total-display");
  if (timeEl) timeEl.textContent = formatTime(backendGetCurrentTime());
  if (totalEl) totalEl.textContent = formatTime(backendGetDuration());
}

function setPlayPauseUI(isPaused) {
  const btn = document.getElementById("playPauseButton");
  if (btn) btn.innerHTML = isPaused ? SVG_PLAY : SVG_PAUSE;
}

function updateRepeatUI() {
  const repeatBtn = document.getElementById("repeatButton");
  if (!repeatBtn) return;
  if (isRepeat) {
    repeatBtn.classList.add("active");
  } else {
    repeatBtn.classList.remove("active");
  }
}

function stopYTProgressPump() {
  if (ytProgressTimer) {
    clearInterval(ytProgressTimer);
    ytProgressTimer = null;
  }
}

function startYTProgressPump(progressBar) {
  stopYTProgressPump();
  ytProgressTimer = setInterval(() => {
    if (!progressBar) return;
    const duration = backendGetDuration();
    const current = backendGetCurrentTime();
    const progress = duration > 0 ? (current / duration) * 100 : 0;
    progressBar.value = progress;
    progressBar.style.background =
      `linear-gradient(to right, #38f2d5 ${progress}%, #0d2b27 ${progress}%)`;
    updateTimeDisplays();
  }, 250);
}

function syncYTVolumeFromSlider() {
  const volumeSlider = document.getElementById("volumeSlider");
  if (!volumeSlider || !ytPlayer) return;

  const volumeStep = parseInt(volumeSlider.value, 10);
  const scaled = getScaledVolume(volumeStep);

  ytPlayer.setVolume(Math.round(scaled * 100));
  if (scaled === 0) ytPlayer.mute();
  else ytPlayer.unMute();
}

function ensureYTPlayer(onReady) {
  const createPlayer = () => {
    if (ytPlayer) {
      onReady?.();
      return;
    }

    const holder = document.getElementById("ytplayer") || (() => {
      const el = document.createElement("div");
      el.id = "ytplayer";
      el.style.width = "0px";
      el.style.height = "0px";
      el.style.position = "absolute";
      el.style.overflow = "hidden";
      el.style.pointerEvents = "none";
      document.body.appendChild(el);
      return el;
    })();

    ytPlayer = new YT.Player(holder, {
      height: "0",
      width: "0",
      videoId: "",
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        rel: 0,
        playsinline: 1
      },
      events: {
        onReady: () => {
          ytPlayerReady = true;
          syncYTVolumeFromSlider();
          onReady?.();
        },
        onStateChange: (e) => {
          if (e.data === YT.PlayerState.ENDED) {
            ytAutoAdvancing = true;
            window._spotifyOnYTEnded?.();
          }
          if (e.data === YT.PlayerState.PLAYING && ytAutoAdvancing) {
            syncYTVolumeFromSlider();
            ytAutoAdvancing = false;
          }
        }
      }
    });
  };

  if (!ytApiReady || !window.YT || !window.YT.Player) {
    const timer = setInterval(() => {
      if (ytApiReady && window.YT && window.YT.Player) {
        clearInterval(timer);
        createPlayer();
      }
    }, 50);
  } else {
    createPlayer();
  }
}

function backendSetSrcAndLoad(song, audio, progressBar) {
  if (!song) return;

  if (isYouTubeSong(song)) {
    ensureYTPlayer(() => {
      const id = song.getYouTubeId();
      if (ytAutoAdvancing) {
        try { ytPlayer.mute(); } catch (e) {}
        ytPlayer?.loadVideoById?.(id);
      } else {
        ytPlayer?.loadVideoById?.(id);
        syncYTVolumeFromSlider();
      }
      if (progressBar) startYTProgressPump(progressBar);
    });

    audio.pause();
    audio.src = "";
    audio.load();
  } else {
    stopYTProgressPump();
    if (ytPlayer) ytPlayer.stopVideo?.();
    audio.src = song.getAudioLink() || "";
    audio.load();
  }
}

function backendPlay(audio) {
  const song = playlist?.getCurrentSong();
  if (!song) return;

  if (isYouTubeSong(song)) {
    ensureYTPlayer(() => {
      ytPlayer?.playVideo?.();
    });
  } else {
    audio.play().catch(e => console.log("Direct playback deferred for user interaction.", e));
  }
  setPlayPauseUI(false);
}

function backendPause(audio) {
  const song = playlist?.getCurrentSong();
  if (!song) return;

  if (isYouTubeSong(song)) {
    ytPlayer?.pauseVideo?.();
  } else {
    audio.pause();
  }
  setPlayPauseUI(true);
}

function backendSetVolume(audio, volume) {
  audio.volume = volume;
  const song = playlist?.getCurrentSong();
  if (isYouTubeSong(song) && ytPlayer) {
    ytPlayer.setVolume(Math.round(volume * 100));
    if (volume === 0) ytPlayer.mute();
    else ytPlayer.unMute();
  }
}

function backendGetCurrentTime() {
  const song = playlist?.getCurrentSong();
  if (isYouTubeSong(song) && ytPlayer) {
    return ytPlayer.getCurrentTime?.() || 0;
  }
  const audio = document.getElementById("audio");
  return audio ? audio.currentTime || 0 : 0;
}

function backendGetDuration() {
  const song = playlist?.getCurrentSong();
  if (isYouTubeSong(song) && ytPlayer) {
    return ytPlayer.getDuration?.() || 0;
  }
  const audio = document.getElementById("audio");
  return audio ? audio.duration || 0 : 0;
}

function backendSeekTo(seconds) {
  const song = playlist?.getCurrentSong();
  const audio = document.getElementById("audio");
  if (isYouTubeSong(song) && ytPlayer) {
    ytPlayer.seekTo(seconds, true);
  } else if (audio && audio.duration > 0) {
    audio.currentTime = seconds;
  }
}

function updateUI(activePlaylist) {
  const currentSong = activePlaylist.getCurrentSong();
  const player = document.getElementById("player");
  if (!player || !currentSong) return;

  player.querySelector("#cover").src = currentSong.getCoverLink() || "";
  player.querySelector("#title").textContent = currentSong.getTitle();
  player.querySelector("#artist").textContent = currentSong.getArtist();
  updateTimeDisplays();
}
window.updateUI = updateUI;

function changePlaylist(newPlaylist) {
  const currentSong = playlist?.getCurrentSong();
  const nextSong = newPlaylist?.getCurrentSong();

  // check if the song is already loaded/playing
  const isSameSong = currentSong && nextSong && (
    (nextSong.audioLink && currentSong.audioLink === nextSong.audioLink) ||
    (nextSong.youtubeId && currentSong.youtubeId === nextSong.youtubeId) ||
    (nextSong.title === currentSong.title && nextSong.artist === currentSong.artist)
  );

  playlist = newPlaylist;
  updateUI(playlist);

  // if the same track is already active, don't restart or reload it
  if (isSameSong) {
    return;
  }

  if (playlist) {
    playlist.currentSongIndex = 0;
  }

  const audio = document.getElementById("audio");
  const progressBar = document.getElementById("progress-bar");

  if (audio && progressBar && playlist?.getCurrentSong()) {
    backendSetSrcAndLoad(playlist.getCurrentSong(), audio, progressBar);
    backendPlay(audio);
  }
}
window.changePlaylist = changePlaylist;

function setupMusicPlayer() {
  const gameWindow = document.getElementById("game_window");
  if (!gameWindow) return;
  if (document.getElementById("player")) return;

  isRepeat = localStorage.getItem("RFB_repeat_mode") === "true";
  const savedVolume = localStorage.getItem("RFB_musRFB_volume");
  const initialVolume = savedVolume !== null ? parseInt(savedVolume, 10) : 1;

  playlist = new Playlist();
  defaultSongs.forEach(songData => {
    playlist.addSong(new Song(songData[0], songData[1], songData[2], songData[3]));
  });
  playlist.currentSongIndex = 0;

  const fontImport = document.createElement("link");
  fontImport.rel = "stylesheet";
  fontImport.href = "https://fonts.googleapis.com/css2?family=Orbitron:wght@800;900&family=VT323&display=swap";
  document.head.appendChild(fontImport);

  const style = document.createElement("style");
  style.textContent = `
    #player {
      display: flex;
      flex-direction: row;
      height: 191px;
      width: 100%;
      background: #232427;
      border: 3px solid #111;
      box-shadow: 0 4px 15px rgba(0,0,0,0.6);
      font-family: 'VT323', monospace;
      box-sizing: border-box;
      user-select: none;
      overflow: hidden;
    }

    #display-box-left {
      width: 191px;
      height: 191px;
      flex-shrink: 0;
      background: #000;
      border-right: 2px solid #111;
    }
    #cover {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    #center-section {
      flex: 1;
      display: flex;
      flex-direction: column;
      background: #18191c;
      padding: 6px;
      box-sizing: border-box;
      justify-content: space-between;
    }

    #lcd-screen {
      background: #02070a;
      border: 3px inset #10161b;
      border-radius: 4px;
      padding: 6px 12px;
      box-shadow: inset 0 0 10px rgba(0,0,0,0.9);
      color: #38f2d5;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 112px;
      box-sizing: border-box;
    }

    .lcd-header {
      display: flex;
      justify-content: space-between;
      font-size: 15px;
      letter-spacing: 2px;
      color: #38f2d5;
      text-shadow: 0 0 4px rgba(56, 242, 213, 0.7);
    }
    .lcd-header-track { flex: 2.2; text-align: left; }
    .lcd-header-time { flex: 1; text-align: center; }
    .lcd-header-total { flex: 1; text-align: right; }

    .lcd-body {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-top: 1px;
    }
    .lcd-song-info {
      flex: 2.2;
      overflow: hidden;
      padding-right: 6px;
    }
    #title {
      font-size: 21px;
      line-height: 1.0;
      margin: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      text-transform: uppercase;
      text-shadow: 0 0 5px rgba(56, 242, 213, 0.9);
      font-weight: normal;
    }
    #artist {
      font-size: 17px;
      margin: 2px 0 0 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      text-transform: uppercase;
      opacity: 0.9;
      text-shadow: 0 0 4px rgba(56, 242, 213, 0.6);
    }

    #time-display {
      flex: 1;
      text-align: center;
      font-size: 26px;
      line-height: 1;
      text-shadow: 0 0 6px rgba(56, 242, 213, 0.9);
    }
    #total-display {
      flex: 1;
      text-align: right;
      font-size: 26px;
      line-height: 1;
      text-shadow: 0 0 6px rgba(56, 242, 213, 0.9);
    }

    .lcd-controls-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 4px;
    }
    #progress-bar {
      flex: 1;
      appearance: none;
      height: 6px;
      background: #0b221e;
      border: 1px solid #1c524b;
      border-radius: 3px;
      outline: none;
      cursor: pointer;
    }
    #progress-bar::-webkit-slider-thumb {
      appearance: none;
      width: 13px;
      height: 13px;
      border-radius: 50%;
      background: #555;
      border: 1px solid #222;
      box-shadow: 0 0 3px #000;
      cursor: pointer;
    }
    #progress-bar::-moz-range-thumb {
      width: 13px;
      height: 13px;
      border-radius: 50%;
      background: #555;
      border: 1px solid #222;
      box-shadow: 0 0 3px #000;
      cursor: pointer;
    }

    .lcd-signal-icon {
      font-size: 11px;
      color: #38f2d5;
      opacity: 0.8;
      white-space: nowrap;
    }

    #controls-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      height: 58px;
      padding: 0 4px;
    }

    .retro-btn {
      background: linear-gradient(180deg, #38393c 0%, #1a1b1d 100%);
      border: 2px solid #0a0b0c;
      border-radius: 6px;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -1px 0 rgba(0,0,0,0.6), 0 3px 4px rgba(0,0,0,0.8);
      color: #ffffff;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 46px;
      transition: all 0.05s ease;
      user-select: none;
    }
    .retro-btn:active {
      transform: translateY(2px);
      box-shadow: inset 0 1px 3px rgba(0,0,0,0.9);
      background: linear-gradient(180deg, #18191b 0%, #292a2c 100%);
    }

    #prevButton { flex: 1.2; }
    #playPauseButton { flex: 1.8; }
    #nextButton { flex: 1.2; }
    #repeatButton { flex: 0.9; color: #888; }

    #repeatButton.active {
      color: #38f2d5;
      border-color: #1c524b;
      box-shadow: inset 0 0 6px rgba(56, 242, 213, 0.4), 0 0 6px rgba(56, 242, 213, 0.3);
    }

    #volume-container {
      width: 75px;
      height: 191px;
      background: #1a1b1d;
      border-left: 2px solid #1c1c1c;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      padding: 8px 0 14px 0;
      box-sizing: border-box;
      flex-shrink: 0;
    }
    .volume-label {
      color: #ffffff;
      font-family: 'Orbitron', sans-serif;
      font-weight: 900;
      font-size: 11px;
      letter-spacing: 2px;
      text-shadow: 0 1px 3px rgba(0,0,0,0.9);
      margin-bottom: 2px;
      text-transform: uppercase;
    }
    #volume-slider-container {
      height: 140px;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    #volumeSlider {
      appearance: none;
      transform: rotate(-90deg);
      width: 120px;
      height: 6px;
      background: #38393c;
      border: 1px solid #555;
      border-radius: 3px;
      outline: none;
      cursor: pointer;
    }
    #volumeSlider::-webkit-slider-thumb {
      appearance: none;
      width: 22px;
      height: 14px;
      background: #ffffff;
      border: 2px solid #888;
      border-radius: 2px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.6), inset 0 1px 0 #fff;
      cursor: pointer;
    }
    #volumeSlider::-moz-range-thumb {
      width: 22px;
      height: 14px;
      background: #ffffff;
      border: 2px solid #888;
      border-radius: 2px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.6), inset 0 1px 0 #fff;
      cursor: pointer;
    }
  `;
  document.head.appendChild(style);

  const playerContainer = document.createElement("div");
  playerContainer.id = "player";
  playerContainer.innerHTML = `
    <div id="display-box-left">
      <img id="cover" src="" alt="Album Cover">
    </div>
    <div id="center-section">
      <div id="lcd-screen">
        <div class="lcd-header">
          <span class="lcd-header-track">TRACK</span>
          <span class="lcd-header-time">TIME</span>
          <span class="lcd-header-total">TOTAL</span>
        </div>
        <div class="lcd-body">
          <div class="lcd-song-info">
            <div id="title">TITLE</div>
            <div id="artist">ARTIST</div>
          </div>
          <div id="time-display">0:00</div>
          <div id="total-display">0:00</div>
        </div>
        <div class="lcd-controls-row">
          <input type="range" id="progress-bar" min="0" max="100" value="0" step="0.1">
          <span class="lcd-signal-icon">..▲</span>
        </div>
      </div>
      <div id="controls-container">
        <button id="prevButton" class="retro-btn" title="Previous">${SVG_PREV}</button>
        <button id="playPauseButton" class="retro-btn" title="Play/Pause">${SVG_PAUSE}</button>
        <button id="nextButton" class="retro-btn" title="Next">${SVG_NEXT}</button>
        <button id="repeatButton" class="retro-btn" title="Repeat">${SVG_REPEAT}</button>
      </div>
    </div>
    <div id="volume-container">
      <div class="volume-label">VOLUME</div>
      <div id="volume-slider-container">
        <input type="range" id="volumeSlider" min="0" max="9" step="1">
      </div>
    </div>
  `;

  gameWindow.insertAdjacentElement("afterend", playerContainer);

  const playPauseButton = document.getElementById("playPauseButton");
  const prevButton = document.getElementById("prevButton");
  const nextButton = document.getElementById("nextButton");
  const repeatButton = document.getElementById("repeatButton");
  const progressBar = document.getElementById("progress-bar");
  const volumeSlider = document.getElementById("volumeSlider");

  const audio = document.createElement("audio");
  audio.id = "audio";
  document.body.appendChild(audio);

  volumeSlider.value = initialVolume;
  audio.volume = getScaledVolume(initialVolume);

  updateRepeatUI();

  window._spotifyOnYTEnded = function () {
    if (isRepeat) {
      backendSetSrcAndLoad(playlist.getCurrentSong(), audio, progressBar);
      backendPlay(audio);
    } else {
      playlist.playNext();
      updateUI(playlist);
      backendSetSrcAndLoad(playlist.getCurrentSong(), audio, progressBar);
      backendPlay(audio);
    }
  };

  audio.addEventListener("timeupdate", () => {
    const duration = backendGetDuration();
    const current = backendGetCurrentTime();
    const progress = duration > 0 ? (current / duration) * 100 : 0;
    progressBar.value = progress;
    progressBar.style.background = `linear-gradient(to right, #38f2d5 ${progress}%, #0b221e ${progress}%)`;
    updateTimeDisplays();
  });

  audio.addEventListener("ended", () => {
    window._spotifyOnYTEnded();
  });

  progressBar.addEventListener("input", () => {
    const duration = backendGetDuration();
    const seekTime = (progressBar.value / 100) * duration;
    backendSeekTo(seekTime);
  });

  volumeSlider.addEventListener("input", () => {
    const volumeStep = parseInt(volumeSlider.value, 10);
    const scaled = getScaledVolume(volumeStep);
    backendSetVolume(audio, scaled);
    localStorage.setItem("RFB_musRFB_volume", volumeStep);
  });

  playPauseButton.addEventListener("click", () => {
    const song = playlist.getCurrentSong();
    let isPaused = true;

    if (isYouTubeSong(song)) {
      const state = ytPlayer?.getPlayerState?.();
      isPaused = !(state === YT.PlayerState.PLAYING);
    } else {
      isPaused = audio.paused;
    }

    if (isPaused) {
      backendPlay(audio);
    } else {
      backendPause(audio);
    }
  });

  prevButton.addEventListener("click", () => {
    playlist.playPrevious();
    updateUI(playlist);
    backendSetSrcAndLoad(playlist.getCurrentSong(), audio, progressBar);
    backendPlay(audio);
  });

  nextButton.addEventListener("click", () => {
    playlist.playNext();
    updateUI(playlist);
    backendSetSrcAndLoad(playlist.getCurrentSong(), audio, progressBar);
    backendPlay(audio);
  });

  repeatButton.addEventListener("click", () => {
    isRepeat = !isRepeat;
    updateRepeatUI();
    localStorage.setItem("RFB_repeat_mode", isRepeat);
  });

  updateUI(playlist);
  backendSetSrcAndLoad(playlist.getCurrentSong(), audio, progressBar);
  backendPlay(audio);
}

setupMusicPlayer();
