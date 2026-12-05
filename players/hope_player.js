// This is a modified version of the music player
// used in the mod Hope.

class Song {
  constructor(title, artist, audioOrYouTube, duration = null) {
    this.title = title;
    this.artist = artist;
    this.duration = duration; // this is optional for YouTube/auto-detected tracks
    this.durationInSeconds = duration ? this.convertDurationToSeconds(duration) : 0;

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

  convertDurationToSeconds(duration) {
    if (!duration || typeof duration !== "string" || !duration.includes(":")) return 0;
    const [minutes, seconds] = duration.split(":").map(Number);
    return (minutes || 0) * 60 + (seconds || 0);
  }

  getTitle() {
    return this.title;
  }

  getArtist() {
    return this.artist;
  }

  getAudioLink() {
    return this.audioLink;
  }

  getYouTubeId() {
    return this.youtubeId;
  }

  getDuration() {
    return this.duration;
  }

  getDurationInSeconds() {
    return this.durationInSeconds;
  }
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
let primaryPlaylist = null;
let secondaryPlaylist = null;
let usingSecondary = false;
let currentVolume = 6; // range: 0..20

let ytApiReady = false;
let ytPlayer = null;
let ytPlayerReady = false;
let ytProgressTimer = null;
let ytAutoAdvancing = false;
let ytConstructing = false;

const ytCallbacks = [];

function flushYTCallbacks() {
  if (!ytPlayer || typeof ytPlayer.loadVideoById !== "function") return;
  while (ytCallbacks.length > 0) {
    const callback = ytCallbacks.shift();
    callback?.();
  }
}

(function injectYouTubeAPI() {
  if (window.YT && window.YT.Player) {
    ytApiReady = true;
    return;
  }
  if (document.getElementById("yt-iframe-api")) return;
  const tag = document.createElement("script");
  tag.id = "yt-iframe-api";
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);
})();

const prevOnYouTubeIframeAPIReady = window.onYouTubeIframeAPIReady;
window.onYouTubeIframeAPIReady = function () {
  ytApiReady = true;
  if (typeof prevOnYouTubeIframeAPIReady === "function") {
    prevOnYouTubeIframeAPIReady();
  }
};

function isYouTubeSong(song) {
  return !!song?.getYouTubeId?.();
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function setPlayPauseUI(isPlaying) {
  const tinyPlay = document.getElementById("tiny-play");
  const tinyPause = document.getElementById("tiny-Pause");
  if (!tinyPlay || !tinyPause) return;

  tinyPlay.style.visibility = isPlaying ? "visible" : "hidden";
  tinyPause.style.visibility = isPlaying ? "hidden" : "visible";
}

function updateVolumeIndicators() {
  const volume1 = document.getElementById("volume-1");
  const volume2 = document.getElementById("volume-2");
  const volume3 = document.getElementById("volume-3");

  if (volume1) volume1.style.visibility = currentVolume > 0 ? "visible" : "hidden";
  if (volume2) volume2.style.visibility = currentVolume > 4 ? "visible" : "hidden";
  if (volume3) volume3.style.visibility = currentVolume > 8 ? "visible" : "hidden";
}

function updateTimeDisplay() {
  const currentTimeElement = document.getElementById("current-time");
  const totalTimeElement = document.getElementById("total-time");
  const currentSong = playlist?.getCurrentSong();
  if (!currentTimeElement || !totalTimeElement || !currentSong) return;

  currentTimeElement.textContent = formatTime(backendGetCurrentTime());

  const explicitDuration = currentSong.getDuration();
  if (explicitDuration) {
    totalTimeElement.textContent = explicitDuration;
  } else {
    const liveDuration = backendGetDuration();
    totalTimeElement.textContent = liveDuration > 0 ? formatTime(liveDuration) : "0:00";
  }
}

function stopYTProgressPump() {
  if (ytProgressTimer) {
    clearInterval(ytProgressTimer);
    ytProgressTimer = null;
  }
}

function startYTProgressPump() {
  stopYTProgressPump();
  ytProgressTimer = setInterval(() => {
    updateTimeDisplay();
  }, 250);
}

function syncYTVolume() {
  if (!ytPlayer) return;
  const volume = currentVolume / 20;
  ytPlayer.setVolume(Math.round(volume * 100));
  if (volume === 0) ytPlayer.mute();
  else ytPlayer.unMute();
}

function ensureYTPlayer(onReady) {
  if (onReady) ytCallbacks.push(onReady);

  if (ytPlayer && ytPlayerReady && typeof ytPlayer.loadVideoById === "function") {
    flushYTCallbacks();
    return;
  }

  if (ytConstructing) return;

  const createPlayer = () => {
    let holder = document.getElementById("ytplayer");
    if (!holder) {
      const el = document.createElement("div");
      el.id = "ytplayer";
      el.style.width = "0px";
      el.style.height = "0px";
      el.style.position = "absolute";
      el.style.overflow = "hidden";
      el.style.pointerEvents = "none";
      document.body.appendChild(el);
      holder = el;
    }

    ytConstructing = true;
    try {
      ytPlayer = new YT.Player("ytplayer", {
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
          onReady: (event) => {
            ytConstructing = false;
            ytPlayer = event.target;
            ytPlayerReady = true;
            syncYTVolume();
            flushYTCallbacks();
          },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.ENDED) {
              ytAutoAdvancing = true;
              window._playerOnTrackEnded?.();
            } else if (e.data === YT.PlayerState.PLAYING) {
              if (ytAutoAdvancing) {
                syncYTVolume();
                ytAutoAdvancing = false;
              }
              setPlayPauseUI(true);
              updateTimeDisplay();
            } else if (e.data === YT.PlayerState.PAUSED) {
              setPlayPauseUI(false);
            }
          }
        }
      });
    } catch (e) {
      ytConstructing = false;
      console.log("Could not create the YouTube player.", e);
    }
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

function backendSetSrcAndLoad(song, audio) {
  if (!song) return;

  if (isYouTubeSong(song)) {
    ensureYTPlayer(() => {
      const id = song.getYouTubeId();
      if (ytAutoAdvancing) {
        try { ytPlayer.mute(); } catch (e) {}
        ytPlayer?.loadVideoById?.(id);
      } else {
        ytPlayer?.loadVideoById?.(id);
        syncYTVolume();
      }
      startYTProgressPump();
    });

    if (audio) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
  } else {
    stopYTProgressPump();
    if (ytPlayer) ytPlayer.stopVideo?.();
    if (audio) {
      audio.src = song.getAudioLink() || "";
      audio.load();
    }
  }
}

function backendPlay(audio) {
  const song = playlist?.getCurrentSong();
  if (!song) return;

  if (isYouTubeSong(song)) {
    ensureYTPlayer(() => {
      ytPlayer?.playVideo?.();
    });
  } else if (audio) {
    audio.play()
      .then(() => setPlayPauseUI(true))
      .catch((e) => {
        setPlayPauseUI(false);
        console.log("Direct playback deferred for user interaction.", e);
      });
  }
}

function backendPause(audio) {
  const song = playlist?.getCurrentSong();
  if (!song) return;

  if (isYouTubeSong(song)) {
    ytPlayer?.pauseVideo?.();
  } else if (audio) {
    audio.pause();
  }
}

function backendSetVolume(audio, volume) {
  if (audio) audio.volume = volume;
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
  const currentSong = activePlaylist?.getCurrentSong();
  const player = document.getElementById("player");
  if (!player || !currentSong) return;

  const titleElement = player.querySelector("#title");
  const artistElement = player.querySelector("#artist");

  titleElement.textContent = currentSong.getTitle();
  artistElement.textContent = currentSong.getArtist();

  const titleTesters = [titleElement, artistElement];

  function checkOverflow(el) {
    if (!el || !el.parentElement) return;
    const container = el.parentElement;
    const steps = Math.max(1, el.textContent.length);

    if (el.scrollWidth > container.clientWidth) {
      el.style.animation = "none";
      void el.offsetWidth; // force reflow
      el.style.animation = `scroll 10s steps(${steps}) infinite`;
    } else {
      el.style.animation = "none";
    }
  }

  titleTesters.forEach(checkOverflow);
  updateTimeDisplay();
}
window.updateUI = updateUI;

function changePlaylist(newPlaylist) {
  if (!newPlaylist) return;
  playlist = newPlaylist;
  playlist.currentSongIndex = 0;

  if (newPlaylist === secondaryPlaylist) usingSecondary = true;
  else if (newPlaylist === primaryPlaylist) usingSecondary = false;

  updateUI(playlist);

  const audio = document.getElementById("audio");
  if (audio) {
    backendSetSrcAndLoad(playlist.getCurrentSong(), audio);
    backendPlay(audio);
    setPlayPauseUI(true);
    updateTimeDisplay();
  }
}
window.changePlaylist = changePlaylist;

function setupMusicPlayer() {
  const gameWindow_player = document.getElementById("game_window");
  if (!gameWindow_player) return;
  if (document.getElementById("player")) return;

  if (!document.getElementById("hope-player-styles")) {
    const style = document.createElement("style");
    style.id = "hope-player-styles";
    style.textContent = `
	 @font-face {
	  font-family: digital;
	  src: url(https://file.garden/Zsz7wL96OyyJ2oZe/Hope%20Fonts/digital);
	}
	@font-face {
	  font-family: silkscreen;
	  src: url(https://file.garden/Zsz7wL96OyyJ2oZe/Hope%20Fonts/silkscreen);
	}
      #player::before {
        content: url("https://file.garden/Zsz7wL96OyyJ2oZe/Hope%20Fonts/marantz");
        background-size: cover;
        background-repeat: no-repeat;
        position: relative;
        right: 10px;
        top: -5px;
      }

      #player {
        height: 191px;
        background-image: linear-gradient(to bottom right, #535657, #222222);
        border-radius: 12px;
        border: 3px solid rgb(68, 68, 68);
        box-shadow: rgba(0, 0, 0, 0.6) 0px 4px 8px, rgba(255, 255, 255, 0.04) 0px 0px 6px inset, rgba(0, 0, 0, 0.5) 0px -2px 2px inset, rgba(255, 255, 255, 0.05) 0px 2px 2px inset;
        position: relative;
      }

      #info-container::after {
        content: " ";
        display: block;
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        background: rgba(186, 186, 186, 0.1);
        opacity: 0;
        z-index: 2;
        pointer-events: none;
      }

      #info-container:before {
        content: " ";
        display: block;
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
        z-index: 2;
        background-size: 100% 2px, 3px 100%;
        pointer-events: none;
      }

      #info-container {
        height: 100px;
        width: 470px;
        text-shadow: rgba(222, 255, 251, 0.9) 0px 0px 4px;
        color: #73ffe4;
        background-color: #0a0a0a;
        position: absolute;
        top: 20%;
        left: 15%;
        overflow: hidden;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        padding-left: 30px;
        border-radius: 6px;
        outline: 6px inset #17171a;
        border: 3px solid;
        border-color: #2b2b2e #414145 #414145 #2b2b2e;
      }

      #tiny-container {
        height: 20px;
        width: auto;
        display: flex;
        flex-direction: row-reverse;
        bottom: 0px;
        right: 10px;
        position: absolute;
        overflow: hidden;
        padding-bottom: 5px;
        gap: 2px;
        align-items: end;
      }

      #tiny-play {
        height: 0px;
        width: 0px;
        border-top: 6px solid transparent;
        border-bottom: 6px solid transparent;
        border-left: 9px solid #73ffe4;
      }

      #tiny-Pause {
        height: 9px;
        width: 9px;
        background: #73FFE4;
        background: linear-gradient(90deg, rgba(115, 255, 228, 1) 0%, rgba(115, 255, 228, 1) 33%, rgba(237, 221, 83, 0) 33%, rgba(115, 255, 228, 0) 66%, rgba(115, 255, 228, 1) 66%, rgba(115, 255, 228, 1) 100%);
        visibility: hidden;
      }

      #volume-display {
        height: 20px;
        width: auto;
        display: flex;
        flex-direction: row;
        gap: 1px;
        align-items: end;
        padding-right: 6px;
        padding-left: 6px;
      }

      #volume-1,
      #volume-2,
      #volume-3 {
        width: 5px;
        background-color: #73ffe4;
        box-shadow: rgba(222, 255, 251, 0.9) 0px 0px 4px;
      }

      #volume-1 {
        height: 3px;
      }

      #volume-2 {
        height: 6px;
      }

      #volume-3 {
        height: 9px;
        visibility: hidden;
      }

      #info-text {
        width: 204.2505px;
        position: relative;
        overflow: hidden;
        white-space: nowrap;
      }

      #time-container {
        width: 50%;
        padding-top: 30px;
        position: relative;
        background-color: #0a0a0a;
        font-family: digital, monospace;
        font-size: 30px;
        display: flex;
        flex-direction: row;
        padding-left: 30px;
        gap: 100px;
      }

      #current-time,
      #total-time {
        width: 100px;
      }

      #current-time::before {
        content: "TIME";
        position: absolute;
        top: 5px;
        font-family: Verdana, sans-serif;
        letter-spacing: 2px;
        background-color: #0a0a0a;
        font-size: 15px;
        font-weight: bold;
      }

      #total-time::before {
        content: "TOTAL";
        position: absolute;
        top: 5px;
        font-family: Verdana, sans-serif;
        letter-spacing: 2px;
        font-size: 15px;
        font-weight: bold;
      }

      #song-info::before {
        content: "TRACK";
        position: absolute;
        top: 5px;
        left: 30px;
        font-family: Verdana, sans-serif;
        letter-spacing: 2px;
        font-size: 15px;
        font-weight: bold;
      }

      #song-info {
        width: 100%;
        text-align: left;
        height: 80px;
        font-size: 15px;
        display: flex;
        top: -4px;
        position: relative;
        flex-direction: row-reverse;
        overflow: hidden;
      }

      #title {
        font-family: digital, monospace;
        text-align: right;
        font-size: 30px;
        width: auto;
        display: inline-block;
        white-space: nowrap;
        z-index: 0;
        top: -3px;
        position: absolute;
      }

      @keyframes scroll {
        0% {
          transform: translateX(0%);
        }
        100% {
          transform: translateX(-100%);
        }
      }

      #artist {
        font-family: silkscreen, monospace;
        font-size: 10px;
        width: 192.6px;
        position: absolute;
        float: left;
        bottom: -12px;
        display: inline-block;
        white-space: nowrap;
        text-transform: uppercase;
      }

      #controls-container {
        display: flex;
        flex-direction: column;
        justify-content: center;
        color: #AF9186;
        font-family: Verdana, sans-serif;
        font-weight: bold;
        letter-spacing: 2px;
        float: right;
        padding-right: 30px;
        width: auto;
        top: 20%;
        position: relative;
        text-align: center;
      }

      #controls {
        display: flex;
        flex-direction: row;
        justify-content: center;
        gap: 20px;
        width: auto;
        padding-bottom: 30px;
      }

      #controls::before {
        content: "BACK PLAY/PAUSE NEXT";
        position: absolute;
        top: -20px;
        font-size: 8px;
        word-spacing: 29px;
        text-align: center;
      }

      #playPauseButton:active,
      #nextButton:active,
      #prevButton:active,
      #volumeUpButton:active,
      #volumeDownButton:active {
        border: 2px outset #17171a;
      }

      #playPauseButton,
      #nextButton,
      #prevButton {
        width: 60px;
        height: 48px;
        cursor: pointer;
        background-image: linear-gradient(to bottom, #4c4c4c 0%, #595959 12%, #666666 25%, #474747 39%, #2c2c2c 50%, #000000 51%, #111111 60%, #2b2b2b 76%, #1c1c1c 91%, #131313 100%);
        border-radius: 4px;
        border: 2px outset #7a7979;
        outline: 4px inset #17171a;
        box-shadow: rgba(0, 0, 0, 0.6) 0px 4px 8px, rgba(255, 255, 255, 0.04) 0px 0px 6px inset, rgba(0, 0, 0, 0.5) 0px -2px 2px inset, rgba(255, 255, 255, 0.05) 0px 2px 2px inset;
      }

      #liveButton {
        width: 60px;
        height: 48px;
        margin-left: -650px;
        margin-top: -50px;
        cursor: pointer;
        background-image: linear-gradient(to bottom, #4c4c4c 0%, #595959 12%, #666666 25%, #474747 39%, #2c2c2c 50%, #000000 51%, #111111 60%, #2b2b2b 76%, #1c1c1c 91%, #131313 100%);
        border-radius: 4px;
        border: 2px outset #7a7979;
        outline: 4px inset #17171a;
        box-shadow: rgba(0, 0, 0, 0.6) 0px 4px 8px, rgba(255, 255, 255, 0.04) 0px 0px 6px inset, rgba(0, 0, 0, 0.5) 0px -2px 2px inset, rgba(255, 255, 255, 0.05) 0px 2px 2px inset;
      }

      #volume-container {
        display: flex;
        flex-direction: row;
        justify-content: center;
        gap: 20px;
        float: right;
        width: auto;
        height: auto;
        position: relative;
      }

      #volumeUpButton::after {
        content: "VOLUME UP";
        cursor: default;
        position: absolute;
        bottom: 30px;
        left: 0px;
        font-size: 8px;
      }

      #volumeDownButton::after {
        content: "VOLUME DOWN";
        cursor: default;
        position: absolute;
        bottom: 30px;
        right: 0px;
        font-size: 8px;
      }

      #volumeUpButton,
      #volumeDownButton {
        height: 20px;
        width: 100px;
        cursor: pointer;
        background-image: linear-gradient(to bottom, #4c4c4c 0%, #595959 12%, #666666 25%, #474747 39%, #2c2c2c 50%, #000000 51%, #111111 60%, #2b2b2b 76%, #1c1c1c 91%, #131313 100%);
        border-radius: 4px;
        border: 2px outset #7a7979;
        outline: 4px inset #17171a;
        box-shadow: rgba(0, 0, 0, 0.6) 0px 4px 8px, rgba(255, 255, 255, 0.04) 0px 0px 6px inset, rgba(0, 0, 0, 0.5) 0px -2px 2px inset, rgba(255, 255, 255, 0.05) 0px 2px 2px inset;
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        -khtml-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;
      }

      #ab {
        background-color: blue;
        position: absolute;
        bottom: 40px;
        visibility: hidden;
      }
    `;
    document.head.appendChild(style);
  }

  primaryPlaylist = new Playlist();
  playlist = primaryPlaylist;

  const primarySongs = [
    new Song("Remember The Time", "Michael Jackson", "https://audio.jukehost.co.uk/JjXNxLy00Ko2A8GTQ3Xs7T4CQdqvNRgF", "4:00"),
    new Song("If I Like It, I Do It", "Jamiroquai", "https://audio.jukehost.co.uk/pmA6w3xNc1KSvZZ68NWyleCM2QDz3xqq", "4:53"),
    new Song("When I Come Around", "Green Day", "https://audio.jukehost.co.uk/a7u66X8FobTgCuPtdGj91PD3RqTR8nbV", "2:58"),
    new Song("Best Imitation Of Myself", "Ben Folds Five", "https://audio.jukehost.co.uk/kndnZicFxfNmpFL1oZm1zHfsuQOMt0k8", "2:38"),
    new Song("The World Is Yours", "Nas", "https://audio.jukehost.co.uk/R4BWwU6EI7XjW3GIgbsVLIQ2pltZE1Zy", "4:50"),
    new Song("She's Electric", "Oasis", "https://audio.jukehost.co.uk/vQajfJCtZTlzKBvXTGiYjX48DDLRK6ML", "3:40"),
    new Song("My Iron Lung", "Radiohead", "https://audio.jukehost.co.uk/Eo1j0lO1IAfevZYHDFgmWXMcEBCBgVHN", "4:37"),
    new Song("Ambitionz Az A Ridah", "2Pac", "https://audio.jukehost.co.uk/8ZMOxDCq19Ahv3yCnHCLfypo1fwuLELj", "4:38")
  ];
  primarySongs.forEach((song) => playlist.addSong(song));

  const playerContainer = document.createElement("div");
  playerContainer.id = "player";

  const infoContainer = document.createElement("div");
  infoContainer.id = "info-container";
  playerContainer.appendChild(infoContainer);

  const songInfo = document.createElement("div");
  songInfo.id = "song-info";
  infoContainer.appendChild(songInfo);

  const tinyContainer = document.createElement("div");
  tinyContainer.id = "tiny-container";
  infoContainer.appendChild(tinyContainer);

  const timeContainer = document.createElement("div");
  timeContainer.id = "time-container";
  songInfo.appendChild(timeContainer);

  const currentTimeElement = document.createElement("span");
  currentTimeElement.id = "current-time";
  currentTimeElement.textContent = "0:00";
  timeContainer.appendChild(currentTimeElement);

  const totalTimeElement = document.createElement("span");
  totalTimeElement.id = "total-time";
  timeContainer.appendChild(totalTimeElement);

  const infoText = document.createElement("div");
  infoText.id = "info-text";
  songInfo.appendChild(infoText);

  const titleElement = document.createElement("p");
  titleElement.id = "title";
  titleElement.style.animation = "scroll 10s steps(17) infinite";
  infoText.appendChild(titleElement);

  const artistElement = document.createElement("p");
  artistElement.id = "artist";
  infoText.appendChild(artistElement);

  const tinyPlay = document.createElement("div");
  tinyPlay.id = "tiny-play";
  tinyContainer.appendChild(tinyPlay);

  const tinyPause = document.createElement("div");
  tinyPause.id = "tiny-Pause";
  tinyContainer.appendChild(tinyPause);

  const volumeDisplay = document.createElement("div");
  volumeDisplay.id = "volume-display";
  tinyContainer.appendChild(volumeDisplay);

  const volume1 = document.createElement("div");
  volume1.id = "volume-1";
  volumeDisplay.appendChild(volume1);

  const volume2 = document.createElement("div");
  volume2.id = "volume-2";
  volumeDisplay.appendChild(volume2);

  const volume3 = document.createElement("div");
  volume3.id = "volume-3";
  volumeDisplay.appendChild(volume3);

  const controlsContainer = document.createElement("div");
  controlsContainer.id = "controls-container";

  const controls = document.createElement("div");
  controls.id = "controls";

  const prevButton = document.createElement("img");
  prevButton.id = "prevButton";
  prevButton.src = "https://file.garden/Zsz7wL96OyyJ2oZe/Hope%20Images/Music%20player/Previous";
  prevButton.alt = "Previous";
  controls.appendChild(prevButton);

  const playPauseButton = document.createElement("img");
  playPauseButton.id = "playPauseButton";
  playPauseButton.src = "https://file.garden/Zsz7wL96OyyJ2oZe/Hope%20Images/Music%20player/Play%20Pause";
  playPauseButton.alt = "Play/Pause";
  controls.appendChild(playPauseButton);

  const nextButton = document.createElement("img");
  nextButton.id = "nextButton";
  nextButton.src = "https://file.garden/Zsz7wL96OyyJ2oZe/Hope%20Images/Music%20player/Next";
  nextButton.alt = "Next";
  controls.appendChild(nextButton);

  controlsContainer.appendChild(controls);

  const liveButton = document.createElement("img");
  liveButton.id = "liveButton";
  liveButton.src = "https://file.garden/aOp8cCiQ5ho9r5b1/1996%3A%20Hope/Live%20Icon%20Resized.png";
  liveButton.alt = "Live";
  controlsContainer.appendChild(liveButton);

  const volumeContainer = document.createElement("div");
  volumeContainer.id = "volume-container";

  const volumeUpButton = document.createElement("div");
  volumeUpButton.id = "volumeUpButton";
  volumeUpButton.textContent = "+";
  volumeContainer.appendChild(volumeUpButton);

  const volumeDownButton = document.createElement("div");
  volumeDownButton.id = "volumeDownButton";
  volumeDownButton.textContent = "-";
  volumeContainer.appendChild(volumeDownButton);

  controlsContainer.appendChild(volumeContainer);
  playerContainer.appendChild(controlsContainer);

  gameWindow_player.insertAdjacentElement("afterend", playerContainer);

  const audio = document.createElement("audio");
  audio.id = "audio";
  document.body.appendChild(audio);

  backendSetVolume(audio, currentVolume / 20);
  updateVolumeIndicators();

  window._playerOnTrackEnded = function () {
    playlist.playNext();
    updateUI(playlist);
    backendSetSrcAndLoad(playlist.getCurrentSong(), audio);
    backendPlay(audio);
    setPlayPauseUI(true);
    updateTimeDisplay();
  };

  audio.addEventListener("ended", () => {
    window._playerOnTrackEnded();
  });

  audio.addEventListener("timeupdate", () => {
    updateTimeDisplay();
  });

  audio.addEventListener("loadedmetadata", () => {
    updateTimeDisplay();
  });

  audio.addEventListener("play", () => {
    setPlayPauseUI(true);
  });

  audio.addEventListener("pause", () => {
    setPlayPauseUI(false);
  });

  playPauseButton.addEventListener("click", () => {
    const song = playlist?.getCurrentSong();
    if (!song) return;

    let isPaused = true;
    if (isYouTubeSong(song)) {
      const state = ytPlayer?.getPlayerState?.();
      isPaused = state !== window.YT?.PlayerState?.PLAYING;
    } else {
      isPaused = audio.paused;
    }

    if (isPaused) {
      backendPlay(audio);
      setPlayPauseUI(true);
    } else {
      backendPause(audio);
      setPlayPauseUI(false);
    }
  });

  nextButton.addEventListener("click", () => {
    playlist.playNext();
    updateUI(playlist);
    backendSetSrcAndLoad(playlist.getCurrentSong(), audio);
    backendPlay(audio);
    setPlayPauseUI(true);
    updateTimeDisplay();
  });

  prevButton.addEventListener("click", () => {
    playlist.playPrevious();
    updateUI(playlist);
    backendSetSrcAndLoad(playlist.getCurrentSong(), audio);
    backendPlay(audio);
    setPlayPauseUI(true);
    updateTimeDisplay();
  });

  volumeUpButton.addEventListener("click", () => {
    if (currentVolume < 20) {
      currentVolume++;
      backendSetVolume(audio, currentVolume / 20);
      updateVolumeIndicators();
    }
  });

  volumeDownButton.addEventListener("click", () => {
    if (currentVolume > 0) {
      currentVolume--;
      backendSetVolume(audio, currentVolume / 20);
      updateVolumeIndicators();
    }
  });

  liveButton.addEventListener("click", () => {
    if (!usingSecondary && !secondaryPlaylist) return;
    usingSecondary = !usingSecondary;
    changePlaylist(usingSecondary ? secondaryPlaylist : primaryPlaylist);
  });

  liveButton.addEventListener("mousedown", () => {
    liveButton.style.transform = "translateY(1px)";
  });
  liveButton.addEventListener("mouseup", () => {
    liveButton.style.transform = "translateY(0px)";
  });
  liveButton.addEventListener("mouseleave", () => {
    liveButton.style.transform = "translateY(0px)";
  });

  updateUI(playlist);
  backendSetSrcAndLoad(playlist.getCurrentSong(), audio);
  backendPlay(audio);
}

function setupSecondaryPlaylist() {
  secondaryPlaylist = new Playlist();

  const secondarySongs = [
    new Song("Remember The Time (Live)", "Michael Jackson", "https://audio.jukehost.co.uk/EALwShkJnjWbMNL4XSdMQeAIyggmNoGS", "5:21"),
    new Song("If I Like It, I Do It (Live)", "Jamiroquai", "https://audio.jukehost.co.uk/7mMrcEO9V6wrHCtWJisilB4xGmCweVT8", "4:23"),
    new Song("When I Come Around (Live)", "Green Day", "https://audio.jukehost.co.uk/iBQDdmb4ptkP9eod9bjwU0tPz7Bn4PwJ", "2:40"),
    new Song("Best Imitation Of Myself (Live)", "Ben Folds Five", "https://audio.jukehost.co.uk/hKHyrTCh9iiOKFoNc2AzYTxZgIsTr1t3", "2:52"),
    new Song("The World Is Yours / It Ain't Hard To Tell (Live)", "Nas", "https://audio.jukehost.co.uk/mzoszzEutPNHtuk459OCwVkMFkukhnN6", "2:34"),
    new Song("She's Electric (Live)", "Oasis", "https://audio.jukehost.co.uk/kFmCrYlEhdr0eISq727vCm2NDUDGrqXN", "3:21"),
    new Song("My Iron Lung (Live)", "Radiohead", "https://audio.jukehost.co.uk/RuxwGLrfbYEIfD7OTWQwI3fcCyhq0cnC", "5:28"),
    new Song("Ambitionz Az A Ridah (Live)", "2Pac", "https://audio.jukehost.co.uk/8BJKEE0tTGAxCeoN7LZUZ6Lbmo4qvxWP", "2:09")
  ];
  secondarySongs.forEach((song) => secondaryPlaylist.addSong(song));
}

setupMusicPlayer();
setupSecondaryPlaylist();