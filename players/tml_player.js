// The music player seen in
// 2000: The Major Leagues.
(function () {
    'use strict';

    const SONGS_DATA = [
        { title: "One Less Year", artist: "ee", coverLink: "https://f4.bcbits.com/img/a2030340371_10.jpg", videoIds: ["kIEfPmBt6oI", "GU1IvUPO__c", "hAwrX0WEL4w"] },
        { title: "Dream Brother", artist: "Jeff Buckley", coverLink: "https://i.discogs.com/6s2qQ7UQt-BdUoo3uUIiUlSkt4VyG3Sk0v1gA5MTVxo/rs:fit/g:sm/q:90/h:340/w:340/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTE2NTM1/MjMtMTM5MTc2NDE1/OS02OTY1LmpwZWc.jpeg", videoIds: ["EaUL-_VZXcg", "3CSa78SA9qo", "LBzh-F96C2U"] },
        { title: "Life'll Kill Ya", artist: "Warren Zevon", coverLink: "https://lh3.googleusercontent.com/zZfn7mRKoJCD3_gg9Esxkk0-KhF7-e932aN1mdISUOEXhx4uJ0CUj46MV7PdOvX_HZ0fWJLVPxxx10k=w544-h544-l90-rj", videoIds: ["B78arywzMdk"] },
        { title: "I Had to Say This", artist: "The Clientele", coverLink: "https://yt3.googleusercontent.com/BZzo9_8zlVeS_a5-2TPN37I1o4UjyjOl500-CxN82ISUvIq2214szPNY8syuS5Zo9ifdxXqgZeE78U9J2A=w544-h544-l90-rj", videoIds: ["A9ImwQZ2MZI", "tLzm9UwXcY4"] },
        { title: "Pastime Paradise", artist: "Rainer", coverLink: "https://f4.bcbits.com/img/a4191176231_10.jpg", videoIds: ["jHqxVfBEAkM"] },
        { title: "Pure Pleasure Seeker", artist: "Moloko", coverLink: "https://uk.rarevinyl.com/cdn/shop/products/moloko-pure-pleasure-seeker-uk-12-inch-vinyl-single-maxi-ecsy99-780389_1024x1024.jpg?v=1708074500", videoIds: ["l70Z65lNxdc", "S_9CCswpAxo"] },
        { title: "Lovers Rock", artist: "Sade", coverLink: "https://lh3.googleusercontent.com/MEO4FFhsjx9lx0HbKpWho0GtiOfKNBNCH885JuGXZ3IsIR0P-rj2gG4AgCGeeAGVNRxv4S5On2JgPQis=w544-h544-l90-rj", videoIds: ["B_NJbDsUlsE", "Z0uEmRU_IkM"] },
        { title: "They Shoot Horse, Don't They?", artist: "Quickspace", coverLink: "https://f4.bcbits.com/img/a3219574695_10.jpg", videoIds: ["gHaDeoOK4Oc", "NOM_xKF7qpY"] },
        { title: "Stabilizers For Big Boys", artist: "Panchiko", coverLink: "https://lh3.googleusercontent.com/aGQBDt47dtfaR2n5Hu_3OIi9JAtVbYzpRz4eEtH37F8ggDtJbr16yWFd-RIonmyQvzygs99FQZax5lEb=w544-h544-l90-rj", videoIds: ["zdBsaBBTIUI", "ZKaOnFQRJgs", "rghRb1pIP6s"] },
        { title: "Into The Void", artist: "Nine Inch Nails", coverLink: "https://resources.tidal.com/images/e5ac15b5/66a3/42d9/878f/cf069eaca8ce/320x320.jpg", videoIds: ["Gz-fYWDRubk", "6fh2-JfrXo8"] },
        { title: "Ten To Twenty", artist: "Sneaker Pimps", coverLink: "https://yt3.googleusercontent.com/NL4TZQ9to8msdvNpssKBLVLnhMhHxbiia1PiuQfG9ZEIFQhBqeKrjubNImxYVPA1LS5P4_s2nuJWU0ubRw=w544-h544-l90-rj", videoIds: ["GsaZx_djAvY", "fIocigvDSC4"] },
        { title: "She Gave Her Angels", artist: "Prince", coverLink: "https://images.genius.com/9c3f355f06e80ccec8f403224317aa4e.1000x1000x1.jpg", videoIds: ["2esy8BaXaOc", "5XqWIXZ5kYM"] },
        { title: "Playing In The Streets", artist: "Pet Shop Boys", coverLink: "https://i.discogs.com/MdGPU8u9N5WaffsyRFbnowqgGADbtzYkRQ2QEI8SSrc/rs:fit/g:sm/q:90/h:598/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTExOTQx/MC0xMzc5NDE2NjYy/LTE0MjcuanBlZw.jpeg", videoIds: ["qpBctHSi_6c"] }
    ];

    let PLAYLISTS_DATA = [];

    const PLAYER_ELEMENT_ID              = "nice-music-player";
    const PLAYER_MAIN_CONTENT_ID         = "player-main-content-wrapper";
    const PLAYER_RIGHT_PANEL_ID          = "player-right-panel";
    const PLAYLIST_SELECTOR_CONTAINER_ID = "player-playlist-selector-container";
    const PLAYLIST_SELECTOR_ID           = "player-playlist-selector";
    const YOUTUBE_PLAYER_DIV_ID          = "youtube-player-container";
    const DISPLAY_BOX_ID                 = "player-display-box";
    const COVER_ID                       = "player-cover";
    const TITLE_LINE_WRAPPER_CLASS       = "player-title-line-wrapper";
    const TITLE_ID                       = "player-title";
    const ARTIST_ID                      = "player-artist";
    const YOUTUBE_LINK_ID                = "player-youtube-link";
    const PREV_BUTTON_ID                 = "player-prev-button";
    const PLAY_PAUSE_BUTTON_ID           = "player-play-pause-button";
    const NEXT_BUTTON_ID                 = "player-next-button";
    const PROGRESS_BAR_CONTAINER_ID      = "player-progress-bar-container";
    const CURRENT_TIME_ID                = "player-current-time";
    const PROGRESS_BAR_ID                = "player-progress-bar";
    const DURATION_ID                    = "player-duration";
    const VOLUME_CONTAINER_ID            = "player-volume-container";
    const VOLUME_ICON_ID                 = "player-volume-icon";
    const VOLUME_PERCENTAGE_ID           = "player-volume-percentage";
    const VOLUME_SLIDER_ID               = "player-volume-slider";
    const REPEAT_BUTTON_ID               = "player-repeat-button";
    const SHUFFLE_BUTTON_ID              = "player-shuffle-button";
    const FAVORITE_BUTTON_ID             = "player-favorite-button";
    const PLAYER_CONTROL_BUTTON_CLASS    = "player-control-button";
    const QUEUE_CONTAINER_ID             = "player-queue-container";
    const QUEUE_TITLE_ID                 = "player-queue-title";
    const QUEUE_LIST_ID                  = "player-queue-list";
    const PLAYER_QUEUE_ITEM_CLASS        = "player-queue-item";
    const QUEUE_TOGGLE_ICON_ID           = "player-queue-toggle-icon";
    const MINIMIZE_BUTTON_ID             = "player-minimize-button";

    const SVG_COLOR   = "%234a4a55";
    const STROKE_W    = "2.5";
    const SVG_HEAD    = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width='24' height='24' fill='none' stroke='${SVG_COLOR}' stroke-width='${STROKE_W}' stroke-linecap='round' stroke-linejoin='round'%3E`;
    const SVG_TAIL    = `%3C/svg%3E`;
    const ICON_PLAY         = `${SVG_HEAD}%3Cpolygon points='6 4 20 12 6 20 6 4' fill='${SVG_COLOR}' stroke='none' /%3E${SVG_TAIL}`;
    const ICON_PAUSE        = `${SVG_HEAD}%3Crect x='6' y='4' width='4' height='16' rx='2' fill='${SVG_COLOR}' stroke='none' /%3E%3Crect x='14' y='4' width='4' height='16' rx='2' fill='${SVG_COLOR}' stroke='none' /%3E${SVG_TAIL}`;
    const ICON_PREV         = `${SVG_HEAD}%3Cpath d='M19 20L9 12l10-8v16z' fill='${SVG_COLOR}' stroke='none' /%3E%3Cline x1='5' y1='19' x2='5' y2='5' /%3E${SVG_TAIL}`;
    const ICON_NEXT         = `${SVG_HEAD}%3Cpath d='M5 4l10 8-10 8V4z' fill='${SVG_COLOR}' stroke='none' /%3E%3Cline x1='19' y1='5' x2='19' y2='19' /%3E${SVG_TAIL}`;
    const ICON_VOLUME       = `${SVG_HEAD}%3Cpolygon points='11 5 6 9 2 9 2 15 6 15 11 19 11 5' /%3E%3Cpath d='M15.54 8.46a5 5 0 0 1 0 7.07' /%3E%3Cpath d='M19.07 4.93a10 10 0 0 1 0 14.14' /%3E${SVG_TAIL}`;
    const ICON_MUTED        = `${SVG_HEAD}%3Cpolygon points='11 5 6 9 2 9 2 15 6 15 11 19 11 5' /%3E%3Cline x1='23' y1='9' x2='17' y2='15' /%3E%3Cline x1='17' y1='9' x2='23' y2='15' /%3E${SVG_TAIL}`;
    const ICON_YOUTUBE      = `${SVG_HEAD}%3Crect x='2' y='4' width='20' height='16' rx='4' /%3E%3Cpolygon points='10 8 16 12 10 16 10 8' fill='${SVG_COLOR}' stroke='none' /%3E${SVG_TAIL}`;
    const ICON_REPEAT_NONE  = `${SVG_HEAD}%3Cpolyline points='17 1 21 5 17 9' /%3E%3Cpath d='M3 11V9a4 4 0 0 1 4-4h14' /%3E%3Cpolyline points='7 23 3 19 7 15' /%3E%3Cpath d='M21 13v2a4 4 0 0 1-4 4H3' opacity='0.3' /%3E${SVG_TAIL}`;
    const ICON_REPEAT_ALL   = `${SVG_HEAD}%3Cpolyline points='17 1 21 5 17 9' /%3E%3Cpath d='M3 11V9a4 4 0 0 1 4-4h14' /%3E%3Cpolyline points='7 23 3 19 7 15' /%3E%3Cpath d='M21 13v2a4 4 0 0 1-4 4H3' /%3E${SVG_TAIL}`;
    const ICON_REPEAT_ONE   = `${SVG_HEAD}%3Cpolyline points='17 1 21 5 17 9' /%3E%3Cpath d='M3 11V9a4 4 0 0 1 4-4h14' /%3E%3Cpolyline points='7 23 3 19 7 15' /%3E%3Cpath d='M21 13v2a4 4 0 0 1-4 4H3' /%3E%3Ctext x='10' y='15' font-family='sans-serif' font-size='8' font-weight='bold' stroke='none' fill='${SVG_COLOR}'%3E1%3C/text%3E${SVG_TAIL}`;
    const ICON_SHUFFLE_OFF  = `${SVG_HEAD}%3Cpolyline points='16 3 21 3 21 8' /%3E%3Cline x1='4' y1='20' x2='21' y2='3' opacity='0.3' /%3E%3Cpolyline points='21 16 21 21 16 21' /%3E%3Cline x1='15' y1='15' x2='21' y2='21' opacity='0.3' /%3E%3Cline x1='4' y1='4' x2='9' y2='9' opacity='0.3' /%3E${SVG_TAIL}`;
    const ICON_SHUFFLE_ON   = `${SVG_HEAD}%3Cpolyline points='16 3 21 3 21 8' /%3E%3Cline x1='4' y1='20' x2='21' y2='3' /%3E%3Cpolyline points='21 16 21 21 16 21' /%3E%3Cline x1='15' y1='15' x2='21' y2='21' /%3E%3Cline x1='4' y1='4' x2='9' y2='9' /%3E${SVG_TAIL}`;
    const ICON_HEART_EMPTY  = `${SVG_HEAD}%3Cpath d='M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' /%3E${SVG_TAIL}`;
    const ICON_HEART_FILLED = `${SVG_HEAD}%3Cpath d='M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' fill='${SVG_COLOR}' /%3E${SVG_TAIL}`;
    const ICON_MINIMIZE     = `${SVG_HEAD}%3Cpolyline points='6 9 12 15 18 9' /%3E${SVG_TAIL}`;
    const ICON_MAXIMIZE     = `${SVG_HEAD}%3Cpolyline points='6 15 12 9 18 15' /%3E${SVG_TAIL}`;

    class Song {
        constructor(title, artist, coverLink, videoIds) {
            this.title = title;
            this.artist = artist;
            this.coverLink = coverLink;
            this.videoIds = Array.isArray(videoIds) ? videoIds : [videoIds];
            this.currentVideoIndex = 0;
        }
        getTitle()          { return this.title; }
        getArtist()         { return this.artist; }
        getCoverLink()      { return this.coverLink; }
        getCurrentVideoId() { return this.videoIds?.length ? this.videoIds[this.currentVideoIndex] : null; }
        getYoutubeLink()    { const id = this.getCurrentVideoId(); return id ? `https://www.youtube.com/watch?v=${id}` : '#'; }
        tryNextVideo()      { if (this.currentVideoIndex < this.videoIds.length - 1) { this.currentVideoIndex++; return true; } return false; }
        resetVideoIndex()   { this.currentVideoIndex = 0; }
    }

    class Playlist {
        constructor(songs = []) { this.songs = songs; this.currentSongIndex = 0; }
        addSong(song)           { this.songs.push(song); }
        getCurrentSong()        { return this.songs.length ? this.songs[this.currentSongIndex] : null; }
        playNext()              { if (this.songs.length) this.currentSongIndex = (this.currentSongIndex + 1) % this.songs.length; }
        playPrevious()          { if (this.songs.length) this.currentSongIndex = (this.currentSongIndex - 1 + this.songs.length) % this.songs.length; }
        setCurrentSongIndex(i)  { if (i >= 0 && i < this.songs.length) this.currentSongIndex = i; }
        isEmpty()               { return this.songs.length === 0; }
        getSongs()              { return this.songs; }
        setSongs(newSongs)      { this.songs = newSongs; }
    }

    let playlist;
    let activePlaylistIndex = 0;
    let originalSongOrderForCurrentPlaylist = [];
    let isShuffleActive    = false;
    let ytPlayer;
    let playerReady        = false;
    let isSeeking          = false;
    let rafId              = null;
    let isUpdaterRunning   = false;
    let volumeBeforeMute   = 0.5;
    let repeatMode         = 'none';

    let hasUserInitiatedPlayback = true;
    let isQueueSectionExpanded   = true;
    let isPlayerMinimized        = false;

    const TARGET_FPS       = 20;
    const FRAME_INTERVAL   = 1000 / TARGET_FPS;
    let lastRafUpdateTime  = 0;
    let playerShouldBeUpdatingWhenVisible = false;

    // DOM references
    let playerContainer, displayBoxElement, playlistSelectorContainer, playlistSelectorElement;
    let coverElement, titleElement, artistElement, youtubeLinkElement;
    let playPauseButton, prevButtonElement, nextButtonElement, favoriteButtonElement;
    let progressBar, progressWrapperElement, currentTimeElement, durationElement;
    let volumeIconElement, volumePercentageElement, volumeSlider;
    let repeatButtonElement, shuffleButtonElement;
    let queueContainerElement, queueListElement, queueTitleElement, queueToggleIconElement;
    let minimizeButtonElement, minimizeButtonImg;

    let cachedDuration        = 0;
    let lastRenderedTimeText  = "";
    let lastRenderedTitle     = "";
    let lastRenderedArtist    = "";
    let lastRenderedCover     = "";
    let lastProgressRatio     = -1;
    let lastVolumePercent     = -1;
    let lastIsPaused          = null;
    let lastMutedState        = null;
    let queueDirty            = true;
    let previousQueueIndex    = null;

    const preloadedImagesSet  = new Set();

    function isPlayerActive() {
        return playerReady && ytPlayer && typeof ytPlayer.getPlayerState === 'function';
    }

    function formatTime(totalSeconds) {
        if (isNaN(totalSeconds) || totalSeconds < 0) return "--:--";
        const total   = totalSeconds | 0;
        const minutes = (total / 60) | 0;
        const seconds = total % 60;
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    }

    function shuffleArray(array) {
        const a = [...array];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function extractYouTubeId(url) {
        const m = String(url).match(/^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/);
        return (m && m[2].length === 11) ? m[2] : url;
    }

    function resetProgressUI() {
        if (progressBar && lastProgressRatio !== 0) {
            progressBar.value = 0;
            progressWrapperElement?.style.setProperty('--progress-ratio', '0');
            lastProgressRatio = 0;
        }
        if (currentTimeElement && lastRenderedTimeText !== "0:00") {
            currentTimeElement.textContent = "0:00";
            lastRenderedTimeText = "0:00";
        }
        if (durationElement && durationElement.textContent !== "--:--") {
            durationElement.textContent = "--:--";
        }
        cachedDuration = 0;
    }

    function updateDurationDisplay() {
        if (!durationElement) return;
        if (!isPlayerActive() || !hasUserInitiatedPlayback) {
            if (durationElement.textContent !== "--:--") durationElement.textContent = "--:--";
            return;
        }
        const formatted = formatTime(cachedDuration || ytPlayer.getDuration());
        if (durationElement.textContent !== formatted) durationElement.textContent = formatted;
    }

    function updatePlayPauseButton(isPaused) {
        if (!playPauseButton || lastIsPaused === isPaused) return;
        lastIsPaused = isPaused;
        const img = playPauseButton.firstElementChild;
        const label = isPaused ? "Play" : "Pause";
        if (img) img.src = isPaused ? ICON_PLAY : ICON_PAUSE;
        playPauseButton.setAttribute('aria-label', label);
        playPauseButton.title = label;
        displayBoxElement?.classList.toggle("playing", !isPaused);
    }

    function updateVolumeIcon() {
        if (!volumeIconElement || !volumeSlider) return;
        const muted = parseFloat(volumeSlider.value) === 0 || (isPlayerActive() && ytPlayer.isMuted());
        if (muted === lastMutedState) return;
        lastMutedState = muted;
        volumeIconElement.src   = muted ? ICON_MUTED : ICON_VOLUME;
        volumeIconElement.alt   = muted ? "Unmute"   : "Mute";
        volumeIconElement.title = muted ? "Unmute"   : "Mute";
    }

    function updateRepeatButtonUI() {
        if (!repeatButtonElement) return;
        const img = repeatButtonElement.firstElementChild;
        repeatButtonElement.classList.remove('repeat-active', 'repeat-one');
        let iconSrc = ICON_REPEAT_NONE, label = "Repeat Off";
        if (repeatMode === 'all') {
            iconSrc = ICON_REPEAT_ALL;
            label = "Repeat All";
            repeatButtonElement.classList.add('repeat-active');
        } else if (repeatMode === 'one') {
            iconSrc = ICON_REPEAT_ONE;
            label = "Repeat One";
            repeatButtonElement.classList.add('repeat-active', 'repeat-one');
        }
        if (img) img.src = iconSrc;
        repeatButtonElement.setAttribute('aria-label', label);
        repeatButtonElement.title = label;
    }

    function updateShuffleButtonUI() {
        if (!shuffleButtonElement) return;
        const img   = shuffleButtonElement.firstElementChild;
        const label = isShuffleActive ? "Shuffle On" : "Shuffle Off";
        shuffleButtonElement.classList.toggle('shuffle-active', isShuffleActive);
        if (img) img.src = isShuffleActive ? ICON_SHUFFLE_ON : ICON_SHUFFLE_OFF;
        shuffleButtonElement.setAttribute('aria-label', label);
        shuffleButtonElement.title = label;
    }

    function scrollQueueToActive(index) {
        if (!isQueueSectionExpanded || !queueListElement) return;
        const item = queueListElement.children[index];
        if (item) {
            const targetTop = item.offsetTop - (queueListElement.clientHeight / 2) + (item.offsetHeight / 2);
            queueListElement.scrollTop = Math.max(0, targetTop);
        }
    }

    function updateQueueDisplay() {
        if (!queueListElement || !playlist) {
            if (queueListElement) queueListElement.innerHTML = `<li class="${PLAYER_QUEUE_ITEM_CLASS} player-queue-empty">List is empty</li>`;
            if (queueTitleElement) queueTitleElement.style.display = (playlist && !playlist.isEmpty()) ? 'flex' : 'none';
            return;
        }

        if (queueTitleElement) queueTitleElement.style.display = 'flex';

        if (playlist.isEmpty()) {
            queueListElement.innerHTML = `<li class="${PLAYER_QUEUE_ITEM_CLASS} player-queue-empty">List is empty</li>`;
            return;
        }

        const currentIndex = playlist.currentSongIndex;

        if (!queueDirty) {
            const items = queueListElement.children;
            if (previousQueueIndex !== null && items[previousQueueIndex]) {
                items[previousQueueIndex].classList.remove('player-queue-item-active');
            }
            if (items[currentIndex]) {
                items[currentIndex].classList.add('player-queue-item-active');
            }
            previousQueueIndex = currentIndex;
            if (isQueueSectionExpanded) scrollQueueToActive(currentIndex);
            return;
        }

        queueDirty = false;
        previousQueueIndex = currentIndex;

        const fragment = document.createDocumentFragment();
        playlist.getSongs().forEach((song, index) => {
            const li = document.createElement("li");
            li.className = PLAYER_QUEUE_ITEM_CLASS;
            li.dataset.songIndex = String(index);

            if (index === currentIndex) li.classList.add('player-queue-item-active');

            const titleSpan = document.createElement("span");
            titleSpan.className = "player-queue-item-title";
            titleSpan.textContent = `${index + 1}. ${song.getTitle()}`;

            const artistSpan = document.createElement("span");
            artistSpan.className = "player-queue-item-artist";
            artistSpan.textContent = ` - ${song.getArtist()}`;

            li.append(titleSpan, artistSpan);
            fragment.appendChild(li);
        });

        queueListElement.replaceChildren(fragment);
        if (isQueueSectionExpanded) scrollQueueToActive(currentIndex);
    }

    function getFavorites() {
        try {
            return JSON.parse(localStorage.getItem('musicPlayerFavorites')) || [];
        } catch {
            return [];
        }
    }

    function saveFavorites(favs) {
        try {
            localStorage.setItem('musicPlayerFavorites', JSON.stringify(favs));
        } catch {}
    }

    function refreshPlaylistsUI() {
        const favs = getFavorites();
        PLAYLISTS_DATA = [{ name: "Default Mix", songs: typeof SONGS_DATA !== 'undefined' ? SONGS_DATA : [] }];

        if (favs.length > 0) {
            PLAYLISTS_DATA.push({ name: "Charlie's Mix", songs: favs });
        }

        const oldVal = playlistSelectorElement ? playlistSelectorElement.value : "0";
        if (playlistSelectorElement) {
            playlistSelectorElement.replaceChildren();
            PLAYLISTS_DATA.forEach((pl, index) => {
                const option = document.createElement("option");
                option.value = String(index);
                option.textContent = pl.name;
                playlistSelectorElement.appendChild(option);
            });

            if (oldVal && parseInt(oldVal, 10) < PLAYLISTS_DATA.length) {
                playlistSelectorElement.value = oldVal;
            } else {
                playlistSelectorElement.value = "0";
                if (activePlaylistIndex !== 0 && typeof loadNewPlaylistByIndex === 'function') {
                    const wasPlaying = hasUserInitiatedPlayback && isPlayerActive() && ytPlayer.getPlayerState() === YT.PlayerState.PLAYING;
                    loadNewPlaylistByIndex(0, wasPlaying);
                }
            }
        }

        if (playlistSelectorContainer) {
            playlistSelectorContainer.style.display = PLAYLISTS_DATA.length > 1 ? 'flex' : 'none';
        }
    }

    function updateFavoriteButtonUI() {
        if (!favoriteButtonElement) return;
        const currentSong = playlist?.getCurrentSong();
        const img = favoriteButtonElement.firstElementChild;
        if (!currentSong) {
            if (img) img.src = ICON_HEART_EMPTY;
            return;
        }
        const favs = getFavorites();
        const songId = currentSong.videoIds[0];
        const isFav = favs.some(s => (s.videoIds ? s.videoIds[0] : s.videoId) === songId);
        if (img) img.src = isFav ? ICON_HEART_FILLED : ICON_HEART_EMPTY;
    }

    function toggleFavorite() {
        const currentSong = playlist?.getCurrentSong();
        if (!currentSong) return;

        const favs = getFavorites();
        const songId = currentSong.videoIds[0];
        const existingIdx = favs.findIndex(s => (s.videoIds ? s.videoIds[0] : s.videoId) === songId);

        if (existingIdx >= 0) {
            favs.splice(existingIdx, 1);
        } else {
            favs.push({
                title: currentSong.title,
                artist: currentSong.artist,
                coverLink: currentSong.coverLink,
                videoIds: currentSong.videoIds
            });
        }
        saveFavorites(favs);
        refreshPlaylistsUI();
        updateFavoriteButtonUI();
    }

    function updateUI() {
        if (!coverElement || !titleElement || !artistElement || !youtubeLinkElement) return;
        const currentSong = playlist?.getCurrentSong();

        if (!currentSong) {
            if (lastRenderedCover !== "") {
                coverElement.src = "";
                coverElement.alt = "No cover art";
                lastRenderedCover = "";
            }
            if (lastRenderedTitle !== "No song loaded") {
                titleElement.textContent = "No song loaded";
                titleElement.title = "";
                lastRenderedTitle = "No song loaded";
            }
            if (lastRenderedArtist !== "") {
                artistElement.textContent = "";
                artistElement.title = "";
                lastRenderedArtist = "";
            }
            youtubeLinkElement.href = "#";
            youtubeLinkElement.classList.add('hidden');
            updatePlayPauseButton(true);
            resetProgressUI();
        } else {
            const coverLink = currentSong.getCoverLink();
            if (lastRenderedCover !== coverLink) {
                coverElement.src = coverLink;
                coverElement.alt = `Cover art for ${currentSong.getTitle()}`;
                lastRenderedCover = coverLink;
            }
            const songTitle = currentSong.getTitle();
            if (lastRenderedTitle !== songTitle) {
                titleElement.textContent = songTitle;
                titleElement.title = songTitle;
                lastRenderedTitle = songTitle;
            }

            const songArtist = currentSong.getArtist();
            if (lastRenderedArtist !== songArtist) {
                artistElement.textContent = songArtist;
                artistElement.title = songArtist;
                lastRenderedArtist = songArtist;
            }

            youtubeLinkElement.href = currentSong.getYoutubeLink();
            youtubeLinkElement.classList.remove('hidden');
        }

        if (isPlayerActive() && hasUserInitiatedPlayback) {
            const state = ytPlayer.getPlayerState();
            updatePlayPauseButton(state !== YT.PlayerState.PLAYING && state !== YT.PlayerState.BUFFERING);
            updateDurationDisplay();
        } else {
            updatePlayPauseButton(true);
            if (durationElement) durationElement.textContent = "--:--";
        }

        updateVolumeIcon();
        updateRepeatButtonUI();
        updateShuffleButtonUI();
        updateFavoriteButtonUI();
        if (playlistSelectorElement && playlistSelectorElement.value !== String(activePlaylistIndex)) {
            playlistSelectorElement.value = String(activePlaylistIndex);
        }
        updateQueueDisplay();
    }

    function preloadNextCover() {
        if (!playlist || playlist.isEmpty()) return;

        const songs = playlist.getSongs();
        const next = songs[(playlist.currentSongIndex + 1) % songs.length];
        const url = next?.getCoverLink();
        if (!url || preloadedImagesSet.has(url)) return;

        preloadedImagesSet.add(url);
        const img = new Image();
        img.src = url;
    }

    function loadCurrentSong(autoplay = false, isRetry = false) {
        const currentSong = playlist?.getCurrentSong();
        if (currentSong && !isRetry) currentSong.resetVideoIndex();

        stopRafUpdater();
        resetProgressUI();

        if (!isPlayerActive() || typeof ytPlayer.loadVideoById !== 'function') {
            updatePlayPauseButton(true);
            return;
        }
        if (!currentSong) {
            ytPlayer.stopVideo();
            updatePlayPauseButton(true);
            return;
        }

        const videoId = currentSong.getCurrentVideoId();
        if (!videoId) { onPlayerError({ data: 100 }); return; }

        ytPlayer.loadVideoById({ videoId, startSeconds: 0, suggestedQuality: 'small' });
        window._musicPlayerAutoplayIntent = autoplay;
    }

    function loadNewPlaylistByIndex(newIndex, autoplayOverride = null) {
        if (newIndex < 0 || newIndex >= PLAYLISTS_DATA.length) return;
        activePlaylistIndex = newIndex;
        const data = PLAYLISTS_DATA[activePlaylistIndex];

        if (isPlayerActive() && hasUserInitiatedPlayback) ytPlayer.stopVideo();
        stopRafUpdater();

        const newSongs = (data.songs || []).map(d => new Song(d.title, d.artist, d.coverLink, d.videoIds || d.videoId));
        originalSongOrderForCurrentPlaylist = [...newSongs];
        queueDirty = true;

        playlist = new Playlist(isShuffleActive ? shuffleArray(newSongs) : newSongs);
        playlist.setCurrentSongIndex(0);

        const shouldAutoplay = hasUserInitiatedPlayback
            ? (autoplayOverride === null ? true : autoplayOverride)
            : false;
        loadCurrentSong(shouldAutoplay);
        if (!shouldAutoplay) updateUI();
    }

    function togglePlayPause() {
        if (!isPlayerActive()) return;

        if (!hasUserInitiatedPlayback) {
            if (playlist.isEmpty()) return;
            hasUserInitiatedPlayback = true;
            loadCurrentSong(true);
            return;
        }

        const state = ytPlayer.getPlayerState();
        if (state === YT.PlayerState.PLAYING) {
            ytPlayer.pauseVideo();
        } else if (state === YT.PlayerState.ENDED && repeatMode !== 'one') {
            playlist.playNext();
            loadCurrentSong(true);
        } else if (!playlist.isEmpty()) {
            ytPlayer.playVideo();
        }
    }

    function rafUpdateProgress(timestamp) {
        if (!isUpdaterRunning) return;
        if (!isPlayerActive() || !hasUserInitiatedPlayback) { stopRafUpdater(); return; }
        if (isSeeking) { rafId = requestAnimationFrame(rafUpdateProgress); return; }

        if (timestamp - lastRafUpdateTime >= FRAME_INTERVAL) {
            lastRafUpdateTime = timestamp;
            const currentTime = ytPlayer.getCurrentTime();
            if (!cachedDuration) cachedDuration = ytPlayer.getDuration();

            if (cachedDuration > 0) {
                const ratio = Math.min(1, Math.max(0, currentTime / cachedDuration));
                if (Math.abs(ratio - lastProgressRatio) > 0.0005) {
                    if (progressBar) progressBar.value = ratio * 100;
                    progressWrapperElement?.style.setProperty('--progress-ratio', ratio);
                    lastProgressRatio = ratio;
                }
                const newTimeText = formatTime(currentTime);
                if (currentTimeElement && newTimeText !== lastRenderedTimeText) {
                    currentTimeElement.textContent = newTimeText;
                    lastRenderedTimeText = newTimeText;
                }
                if (durationElement?.textContent === "--:--") updateDurationDisplay();
            } else {
                resetProgressUI();
            }
        }
        rafId = requestAnimationFrame(rafUpdateProgress);
    }

    function startRafUpdater() {
        if (isUpdaterRunning || !isPlayerActive() || ytPlayer.getPlayerState() !== YT.PlayerState.PLAYING || !hasUserInitiatedPlayback) return;
        if (document.visibilityState === 'hidden') { playerShouldBeUpdatingWhenVisible = true; return; }
        isUpdaterRunning  = true;
        lastRafUpdateTime = 0;
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(rafUpdateProgress);
    }

    function stopRafUpdater() {
        isUpdaterRunning = false;
        if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
    }

    function handleVisibilityChange() {
        if (!isPlayerActive() || !hasUserInitiatedPlayback) return;
        if (document.visibilityState === 'hidden') {
            if (isUpdaterRunning || ytPlayer.getPlayerState() === YT.PlayerState.PLAYING) {
                stopRafUpdater();
                playerShouldBeUpdatingWhenVisible = true;
            }
        } else {
            playerShouldBeUpdatingWhenVisible = false;
            if (ytPlayer.getPlayerState() === YT.PlayerState.PLAYING && !isUpdaterRunning) {
                startRafUpdater();
            }
        }
    }

    function onPlayerReady() {
        playerReady = true;
        setVolumeFromSlider(false);
        updateUI();
        if (hasUserInitiatedPlayback && playlist && !playlist.isEmpty()) {
            loadCurrentSong(true);
        }
    }

    function onPlayerStateChange(event) {
        const state = event.data;

        switch (state) {
            case YT.PlayerState.PLAYING:
                cachedDuration = ytPlayer.getDuration();
                updateDurationDisplay();
                preloadNextCover();
                updatePlayPauseButton(false);
                startRafUpdater();
                break;

            case YT.PlayerState.PAUSED:
                updatePlayPauseButton(true);
                stopRafUpdater();
                break;

            case YT.PlayerState.ENDED:
                stopRafUpdater();
                updatePlayPauseButton(true);
                if (progressBar) progressBar.value = 100;
                progressWrapperElement?.style.setProperty('--progress-ratio', '1');
                if (currentTimeElement && cachedDuration > 0) {
                    currentTimeElement.textContent = formatTime(cachedDuration);
                }

                if (!hasUserInitiatedPlayback) { updateUI(); return; }

                if (repeatMode === 'one') {
                    ytPlayer.seekTo(0, true);
                    ytPlayer.playVideo();
                } else {
                    const prevIndex = playlist.currentSongIndex;
                    playlist.playNext();
                    const wrapped = playlist.currentSongIndex === 0 && prevIndex === playlist.getSongs().length - 1;
                    loadCurrentSong(!(wrapped && repeatMode !== 'all'));
                }
                break;

            case YT.PlayerState.BUFFERING:
                updatePlayPauseButton(false);
                break;

            case YT.PlayerState.CUED:
                updatePlayPauseButton(true);
                stopRafUpdater();
                resetProgressUI();
                updateUI();
                if (window._musicPlayerAutoplayIntent === true) ytPlayer.playVideo();
                break;

            case YT.PlayerState.UNSTARTED:
                updatePlayPauseButton(true);
                stopRafUpdater();
                if (currentTimeElement) currentTimeElement.textContent = "0:00";
                if (durationElement) durationElement.textContent = "--:--";
                updateUI();
                break;
        }
    }

    function onPlayerError(event) {
        const recoverableCodes = [2, 5, 100, 101, 150];
        const errorMessages    = { 2: 'Invalid parameter.', 5: 'HTML5 error.', 100: 'Not found/private.', 101: 'Embedding disallowed.', 150: 'Embedding disallowed.' };
        const msg = errorMessages[event.data] || `Unknown error (${event.data})`;

        const currentSong = playlist?.getCurrentSong();
        if (currentSong && recoverableCodes.includes(event.data) && currentSong.tryNextVideo()) {
            loadCurrentSong(window._musicPlayerAutoplayIntent, true);
            return;
        }

        updatePlayPauseButton(true);
        stopRafUpdater();
        if (titleElement)  { titleElement.textContent  = "Error"; lastRenderedTitle  = "Error"; }
        if (artistElement) { artistElement.textContent = msg;     lastRenderedArtist = msg; }
    }

    function setVolumeFromSlider(shouldUnmute = true) {
        if (!volumeSlider || !volumePercentageElement) return;
        const newPercent = Math.round(parseFloat(volumeSlider.value) * 100);
        if (lastVolumePercent === newPercent) return;

        volumeSlider.style.setProperty('--volume-percent', `${newPercent}%`);
        volumePercentageElement.textContent = `${newPercent}%`;
        lastVolumePercent = newPercent;

        if (isPlayerActive()) {
            ytPlayer.setVolume(newPercent);
            if (shouldUnmute && newPercent > 0 && ytPlayer.isMuted()) ytPlayer.unMute();
            if (newPercent === 0 && !ytPlayer.isMuted()) ytPlayer.mute();
        }
    }

    function toggleMute() {
        if (!isPlayerActive() || !volumeSlider) return;

        if (ytPlayer.isMuted()) {
            const restore = volumeBeforeMute > 0 ? volumeBeforeMute : 0.5;
            ytPlayer.unMute();
            ytPlayer.setVolume(restore * 100);
            volumeSlider.value = restore;
        } else {
            const current = parseFloat(volumeSlider.value);
            if (current > 0) volumeBeforeMute = current;
            ytPlayer.mute();
            volumeSlider.value = 0;
        }
        setVolumeFromSlider(false);
        updateVolumeIcon();
    }

    function toggleRepeatMode() {
        repeatMode = repeatMode === 'none' ? 'all' : repeatMode === 'all' ? 'one' : 'none';
        updateRepeatButtonUI();
        updateQueueDisplay();
    }

    function toggleShuffleMode() {
        if (!playlist || playlist.isEmpty()) return;
        isShuffleActive = !isShuffleActive;
        const current = playlist.getCurrentSong();
        playlist.setSongs(isShuffleActive ? shuffleArray(originalSongOrderForCurrentPlaylist) : [...originalSongOrderForCurrentPlaylist]);
        queueDirty = true;
        if (current) {
            const newIdx = playlist.getSongs().findIndex(s => s.getCurrentVideoId() === current.getCurrentVideoId());
            playlist.setCurrentSongIndex(newIdx !== -1 ? newIdx : 0);
        } else {
            playlist.setCurrentSongIndex(0);
        }
        updateUI();
    }

    function toggleQueueExpansion() {
        isQueueSectionExpanded = !isQueueSectionExpanded;
        if (!queueContainerElement) return;
        queueContainerElement.classList.toggle('queue-collapsed', !isQueueSectionExpanded);
        if (queueToggleIconElement) queueToggleIconElement.textContent = isQueueSectionExpanded ? "▼" : "▶";
    }

    function toggleMinimizePlayer() {
        isPlayerMinimized = !isPlayerMinimized;
        playerContainer?.classList.toggle('minimized', isPlayerMinimized);
        if (minimizeButtonImg) minimizeButtonImg.src = isPlayerMinimized ? ICON_MAXIMIZE : ICON_MINIMIZE;
        if (minimizeButtonElement) minimizeButtonElement.title = isPlayerMinimized ? "Expand player" : "Minimize player";
    }

    window.playEndingSong = (title, artist, cover, urls) => {
        if (!ytPlayer) return;

        const urlArray = Array.isArray(urls) ? urls : [urls];
        const videoIds = urlArray.map(extractYouTubeId);

        const endingSong = new Song(title, artist, cover, videoIds);
        playlist = new Playlist([endingSong]);
        playlist.setCurrentSongIndex(0);
        loadCurrentSong(true);
    };

    function createPlayerElements() {
        const fragment = document.createDocumentFragment();

        playerContainer    = document.createElement("div");
        playerContainer.id = PLAYER_ELEMENT_ID;
        fragment.appendChild(playerContainer);

        minimizeButtonElement       = document.createElement("button");
        minimizeButtonElement.id    = MINIMIZE_BUTTON_ID;
        minimizeButtonElement.title = "Minimize Player";
        minimizeButtonImg           = document.createElement("img");
        minimizeButtonImg.src       = ICON_MINIMIZE;
        minimizeButtonImg.alt       = "Minimize";
        minimizeButtonElement.appendChild(minimizeButtonImg);
        playerContainer.appendChild(minimizeButtonElement);

        const mainPlayerArea    = document.createElement("div");
        mainPlayerArea.id       = "player-main-area";
        playerContainer.appendChild(mainPlayerArea);

        const mainContentWrapper    = document.createElement("div");
        mainContentWrapper.id       = PLAYER_MAIN_CONTENT_ID;
        mainPlayerArea.appendChild(mainContentWrapper);

        displayBoxElement    = document.createElement("div");
        displayBoxElement.id = DISPLAY_BOX_ID;
        const cdWrapper      = document.createElement("div");
        cdWrapper.id         = "player-cd-wrapper";
        const cdDisc         = document.createElement("div");
        cdDisc.id            = "player-cd-disc";
        cdWrapper.appendChild(cdDisc);
        displayBoxElement.appendChild(cdWrapper);
        coverElement         = document.createElement("img");
        coverElement.id      = COVER_ID;
        coverElement.alt     = "Album cover";
        coverElement.src     = "";
        displayBoxElement.appendChild(coverElement);
        mainContentWrapper.appendChild(displayBoxElement);

        const rightPanel    = document.createElement("div");
        rightPanel.id       = PLAYER_RIGHT_PANEL_ID;
        mainContentWrapper.appendChild(rightPanel);

        playlistSelectorContainer    = document.createElement("div");
        playlistSelectorContainer.id = PLAYLIST_SELECTOR_CONTAINER_ID;
        const playlistLabel          = document.createElement("label");
        playlistLabel.htmlFor        = PLAYLIST_SELECTOR_ID;
        playlistLabel.textContent    = "Select playlist:";
        playlistSelectorContainer.appendChild(playlistLabel);
        playlistSelectorElement      = document.createElement("select");
        playlistSelectorElement.id   = PLAYLIST_SELECTOR_ID;
        playlistSelectorElement.title = "Select playlist";
        playlistSelectorContainer.appendChild(playlistSelectorElement);

        const infoContainer     = document.createElement("div");
        infoContainer.id        = "player-info-container";
        const songInfo          = document.createElement("div");
        songInfo.id             = "player-song-info";
        const titleLineWrapper  = document.createElement("div");
        titleLineWrapper.className = TITLE_LINE_WRAPPER_CLASS;
        titleElement            = document.createElement("h3");
        titleElement.id         = TITLE_ID;
        titleElement.textContent = "Loading...";
        youtubeLinkElement      = document.createElement("a");
        youtubeLinkElement.id   = YOUTUBE_LINK_ID;
        youtubeLinkElement.target = "_blank";
        youtubeLinkElement.rel  = "noopener noreferrer";
        youtubeLinkElement.title = "Watch on YouTube";
        youtubeLinkElement.classList.add('hidden');
        const ytIcon            = document.createElement("img");
        ytIcon.src              = ICON_YOUTUBE;
        ytIcon.alt              = "YouTube";
        youtubeLinkElement.appendChild(ytIcon);
        titleLineWrapper.append(titleElement, youtubeLinkElement);
        artistElement           = document.createElement("p");
        artistElement.id        = ARTIST_ID;
        artistElement.textContent = "";
        songInfo.append(titleLineWrapper, artistElement);
        infoContainer.appendChild(songInfo);
        rightPanel.appendChild(infoContainer);

        const progressBarContainer    = document.createElement("div");
        progressBarContainer.id       = PROGRESS_BAR_CONTAINER_ID;
        currentTimeElement            = document.createElement("span");
        currentTimeElement.id         = CURRENT_TIME_ID;
        currentTimeElement.textContent = "0:00";
        progressBarContainer.appendChild(currentTimeElement);

        progressWrapperElement        = document.createElement("div");
        progressWrapperElement.id     = "player-progress-wrapper";
        const visualTrack             = document.createElement("div");
        visualTrack.className         = "visual-track";
        const visualFill              = document.createElement("div");
        visualFill.id                 = "player-visual-fill";
        visualFill.className          = "visual-fill";
        const visualThumb             = document.createElement("div");
        visualThumb.id                = "player-visual-thumb";
        visualThumb.className         = "visual-thumb";
        progressBar                   = document.createElement("input");
        progressBar.type              = "range";
        progressBar.id                = PROGRESS_BAR_ID;
        progressBar.className         = "invisible-slider";
        progressBar.value             = "0";
        progressBar.min               = "0";
        progressBar.max               = "100";
        progressBar.step              = "0.01";
        progressBar.title             = "Seek";
        progressWrapperElement.style.setProperty('--progress-ratio', '0');
        progressWrapperElement.append(visualTrack, visualFill, visualThumb, progressBar);
        progressBarContainer.appendChild(progressWrapperElement);

        durationElement               = document.createElement("span");
        durationElement.id            = DURATION_ID;
        durationElement.textContent   = "--:--";
        progressBarContainer.appendChild(durationElement);
        rightPanel.appendChild(progressBarContainer);

        const controlsContainer   = document.createElement("div");
        controlsContainer.id      = "player-controls-container";
        const controls            = document.createElement("div");
        controls.id               = "player-controls";

        shuffleButtonElement      = document.createElement("button");
        shuffleButtonElement.id   = SHUFFLE_BUTTON_ID;
        shuffleButtonElement.classList.add(PLAYER_CONTROL_BUTTON_CLASS, 'player-shuffle-button');
        const shuffleIcon         = document.createElement("img");
        shuffleIcon.alt           = "";
        shuffleIcon.src           = ICON_SHUFFLE_OFF;
        shuffleButtonElement.appendChild(shuffleIcon);

        prevButtonElement         = document.createElement("button");
        prevButtonElement.id      = PREV_BUTTON_ID;
        prevButtonElement.classList.add(PLAYER_CONTROL_BUTTON_CLASS);
        prevButtonElement.setAttribute('aria-label', 'Previous song');
        prevButtonElement.title   = 'Previous song';
        const prevIcon            = document.createElement("img");
        prevIcon.src              = ICON_PREV;
        prevIcon.alt              = "";
        prevButtonElement.appendChild(prevIcon);

        playPauseButton           = document.createElement("button");
        playPauseButton.id        = PLAY_PAUSE_BUTTON_ID;
        playPauseButton.classList.add(PLAYER_CONTROL_BUTTON_CLASS);
        const playPauseIcon       = document.createElement("img");
        playPauseIcon.alt         = "";
        playPauseIcon.src         = ICON_PLAY;
        playPauseButton.appendChild(playPauseIcon);

        nextButtonElement         = document.createElement("button");
        nextButtonElement.id      = NEXT_BUTTON_ID;
        nextButtonElement.classList.add(PLAYER_CONTROL_BUTTON_CLASS);
        nextButtonElement.setAttribute('aria-label', 'Next song');
        nextButtonElement.title   = 'Next song';
        const nextIcon            = document.createElement("img");
        nextIcon.src              = ICON_NEXT;
        nextIcon.alt              = "";
        nextButtonElement.appendChild(nextIcon);

        repeatButtonElement       = document.createElement("button");
        repeatButtonElement.id    = REPEAT_BUTTON_ID;
        repeatButtonElement.classList.add(PLAYER_CONTROL_BUTTON_CLASS, 'player-repeat-button');
        const repeatIcon          = document.createElement("img");
        repeatIcon.alt            = "";
        repeatIcon.src            = ICON_REPEAT_NONE;
        repeatButtonElement.appendChild(repeatIcon);

        favoriteButtonElement     = document.createElement("button");
        favoriteButtonElement.id  = FAVORITE_BUTTON_ID;
        favoriteButtonElement.classList.add(PLAYER_CONTROL_BUTTON_CLASS, 'player-favorite-button');
        favoriteButtonElement.title = "Favorite";
        const favIcon             = document.createElement("img");
        favIcon.alt               = "Favorite";
        favIcon.src               = ICON_HEART_EMPTY;
        favoriteButtonElement.appendChild(favIcon);

        controls.append(shuffleButtonElement, prevButtonElement, playPauseButton, nextButtonElement, repeatButtonElement, favoriteButtonElement);
        controlsContainer.appendChild(controls);
        controlsContainer.appendChild(playlistSelectorContainer);

        const volContainer        = document.createElement("div");
        volContainer.id           = VOLUME_CONTAINER_ID;
        volumeIconElement         = document.createElement("img");
        volumeIconElement.id      = VOLUME_ICON_ID;
        volumeIconElement.alt     = "Mute";
        volumeIconElement.title   = "Mute/Unmute";
        volumeIconElement.style.cursor = 'pointer';
        volumeIconElement.src     = ICON_VOLUME;
        volumePercentageElement   = document.createElement("span");
        volumePercentageElement.id = VOLUME_PERCENTAGE_ID;
        volumePercentageElement.textContent = "50%";
        volumeSlider              = document.createElement("input");
        volumeSlider.type         = "range";
        volumeSlider.id           = VOLUME_SLIDER_ID;
        volumeSlider.min          = "0";
        volumeSlider.max          = "1";
        volumeSlider.step         = "0.01";
        volumeSlider.value        = "0.5";
        volumeSlider.title        = "Adjust volume";
        volumeSlider.style.setProperty('--volume-percent', '50%');
        volContainer.append(volumeIconElement, volumePercentageElement, volumeSlider);
        controlsContainer.appendChild(volContainer);
        rightPanel.appendChild(controlsContainer);

        queueContainerElement     = document.createElement("div");
        queueContainerElement.id  = QUEUE_CONTAINER_ID;
        queueTitleElement         = document.createElement("h4");
        queueTitleElement.id      = QUEUE_TITLE_ID;
        queueTitleElement.innerHTML = `Tracklist <span id="${QUEUE_TOGGLE_ICON_ID}">${isQueueSectionExpanded ? "▼" : "▶"}</span>`;
        queueToggleIconElement    = queueTitleElement.querySelector(`#${QUEUE_TOGGLE_ICON_ID}`);
        queueListElement          = document.createElement("ul");
        queueListElement.id       = QUEUE_LIST_ID;
        queueContainerElement.append(queueTitleElement, queueListElement);
        mainPlayerArea.appendChild(queueContainerElement);

        const youtubePlayerDiv    = document.createElement("div");
        youtubePlayerDiv.id       = YOUTUBE_PLAYER_DIV_ID;
        fragment.appendChild(youtubePlayerDiv);

        return fragment;
    }

    function bindUIEventListeners() {
        minimizeButtonElement.addEventListener("click", toggleMinimizePlayer);
        playPauseButton.addEventListener("click", togglePlayPause);

        nextButtonElement.addEventListener("click", () => {
            if (!hasUserInitiatedPlayback) {
                if (playlist.isEmpty()) return;
                hasUserInitiatedPlayback = true;
                playlist.playNext();
                loadCurrentSong(true);
                return;
            }
            const wasPlaying = isPlayerActive() && ytPlayer.getPlayerState() === YT.PlayerState.PLAYING;
            const shouldPlay = wasPlaying || repeatMode === 'all' || playlist.currentSongIndex !== playlist.getSongs().length - 1;
            playlist.playNext();
            loadCurrentSong(shouldPlay);
        });

        prevButtonElement.addEventListener("click", () => {
            if (!hasUserInitiatedPlayback) {
                if (playlist.isEmpty()) return;
                hasUserInitiatedPlayback = true;
                playlist.playPrevious();
                loadCurrentSong(true);
                return;
            }
            const wasPlaying = isPlayerActive() && ytPlayer.getPlayerState() === YT.PlayerState.PLAYING;
            playlist.playPrevious();
            loadCurrentSong(wasPlaying || repeatMode === 'all');
        });

        repeatButtonElement.addEventListener("click", toggleRepeatMode);
        shuffleButtonElement.addEventListener("click", toggleShuffleMode);
        favoriteButtonElement.addEventListener("click", toggleFavorite);
        volumeIconElement.addEventListener("click", toggleMute);
        queueTitleElement.addEventListener('click', toggleQueueExpansion);

        const onSeekStart = () => { isSeeking = true; stopRafUpdater(); };
        progressBar.addEventListener("mousedown", onSeekStart);
        progressBar.addEventListener("touchstart", onSeekStart, { passive: true });

        progressBar.addEventListener("input", () => {
            if (!isSeeking || !hasUserInitiatedPlayback) return;
            const ratio = progressBar.value / 100;
            progressWrapperElement?.style.setProperty('--progress-ratio', ratio);
            if (isPlayerActive() && currentTimeElement) {
                const dur = cachedDuration || ytPlayer.getDuration();
                if (dur > 0) currentTimeElement.textContent = formatTime(ratio * dur);
            }
        });

        const commitSeek = () => {
            if (!isSeeking) return;
            isSeeking = false;
            if (!hasUserInitiatedPlayback || !isPlayerActive() || typeof ytPlayer.seekTo !== 'function') return;
            const dur = cachedDuration || ytPlayer.getDuration();
            if (dur > 0) {
                const seekTime = (progressBar.value / 100) * dur;
                ytPlayer.seekTo(seekTime, true);
                if (currentTimeElement) currentTimeElement.textContent = formatTime(seekTime);
            }
            if (ytPlayer.getPlayerState() === YT.PlayerState.PLAYING) startRafUpdater();
            else stopRafUpdater();
        };
        progressBar.addEventListener("mouseup", commitSeek);
        progressBar.addEventListener("touchend", commitSeek);

        volumeSlider.addEventListener("input", () => {
            setVolumeFromSlider(true);
            updateVolumeIcon();
        });

        playlistSelectorElement.addEventListener("change", (e) => {
            const newIndex = parseInt(e.target.value, 10);
            if (isNaN(newIndex)) return;
            const wasPlaying = hasUserInitiatedPlayback && isPlayerActive() && ytPlayer.getPlayerState() === YT.PlayerState.PLAYING;
            loadNewPlaylistByIndex(newIndex, hasUserInitiatedPlayback ? wasPlaying : false);
        });

        queueListElement?.addEventListener('click', (e) => {
            const item = e.target.closest(`.${PLAYER_QUEUE_ITEM_CLASS}`);
            if (!item?.dataset.songIndex) return;
            if (!hasUserInitiatedPlayback) hasUserInitiatedPlayback = true;
            const idx = parseInt(item.dataset.songIndex, 10);
            if (playlist.currentSongIndex !== idx) {
                playlist.setCurrentSongIndex(idx);
                loadCurrentSong(true);
            }
        });

        document.addEventListener('visibilitychange', handleVisibilityChange);
    }

    function injectPlayerStyles() {
        const styleId = "nice-music-player-styles";
        if (document.getElementById(styleId)) return;
        const style   = document.createElement("style");
        style.id      = styleId;
        style.textContent = `
            :root {
              --player-bg-grad: linear-gradient(180deg, #f9f6ef, #e8e1d4);
              --player-border: #a89274;
              --text-primary: #1f2f46;
              --text-secondary: #4c5d75;
              --accent-color: #b04a3a;
              --accent-color-hover: #2b5a8a;
              --surface-light: #ffffff;
              --surface-inset: #c9d6e8;
              --button-grad: linear-gradient(180deg, #ffffff 0%, #d0d9e6 100%);
              --cover-art-size: 10rem;
              --base-font-size: 13px;
              --border-radius: 6px;
              --button-size: 34px;
              --font-family: 'Trebuchet MS', 'Lucida Sans Unicode', 'Lucida Grande', 'Verdana', sans-serif;
            }

            #${PLAYER_ELEMENT_ID} {
                background: var(--player-bg-grad); font-family: var(--font-family);
                font-size: var(--base-font-size); color: var(--text-primary); padding: 18px;
                outline: 1px solid #a0a0a0; border: 2px solid; border-color: #ffffff #7f9db9 #7f9db9 #ffffff;
                box-shadow: 0 0 0 1px #5c738f; border-radius: 2px; margin: 20px auto;
                overflow: hidden; position: relative; box-sizing: border-box; max-width: clamp(45rem, 70vw, 55rem);
            }
            #player-main-area { display: flex; flex-direction: column; }
            #${PLAYER_MAIN_CONTENT_ID} { display: flex; align-items: flex-start; gap: 20px; width: 100%; }
            #${PLAYER_RIGHT_PANEL_ID} { display: flex; flex-direction: column; flex-grow: 1; min-width: 0; }
            #${PLAYLIST_SELECTOR_CONTAINER_ID} { display: none; align-items: center; gap: 8px; margin-left: auto; }
            #${PLAYLIST_SELECTOR_CONTAINER_ID} label { font-size: 11px; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; font-weight: bold; margin: 0; }
            #${PLAYLIST_SELECTOR_ID} { background: rgba(255,255,255,0.5); border: 1px solid rgba(0,0,0,0.2); border-radius: 4px; padding: 2px 6px; font-family: inherit; font-size: 11px; color: var(--text-primary); cursor: pointer; outline: none; transition: background 0.2s; }
            #${PLAYLIST_SELECTOR_ID}:hover { background: rgba(255,255,255,0.8); }

            #player-playlist-selector { margin: 0 5px; padding: 2px; }
            .hidden { display: none !important; }

            #${MINIMIZE_BUTTON_ID} {
                position: absolute; top: 8px; right: 8px; width: 24px; height: 24px;
                background: transparent; border: none; cursor: pointer; display: flex;
                align-items: center; justify-content: center; opacity: 0.6;
                transition: opacity 0.2s, transform 0.2s; z-index: 10; padding: 0;
            }
            #${MINIMIZE_BUTTON_ID}:hover { opacity: 1; transform: scale(1.1); }
            #${MINIMIZE_BUTTON_ID} img { width: 16px; height: 16px; pointer-events: none; }

            #${DISPLAY_BOX_ID} {
                display: block; flex-shrink: 0; position: relative; background-color: #1a1a1a; padding: 4px 4px 4px 22px;
                border-radius: 2px; box-shadow: 3px 3px 6px rgba(0,0,0,0.25), inset 1px 1px 0 rgba(255,255,255,0.15);
                margin-right: 0; transition: margin-right 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
                z-index: 1;
            }
            #${DISPLAY_BOX_ID}.playing { margin-right: calc(var(--cover-art-size) * 0.40); }
            #${DISPLAY_BOX_ID}::before {
                content: ''; position: absolute; top: 0; bottom: 0; left: 0; width: 18px;
                background: repeating-linear-gradient(to bottom, #2a2a2a, #2a2a2a 2px, #111 3px, #111 4px);
                border-right: 1px solid #000; border-radius: 2px 0 0 2px; box-shadow: inset 1px 0 0 rgba(255,255,255,0.1);
            }
            #${DISPLAY_BOX_ID}::after {
                content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
                background: linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.05) 45%, rgba(255,255,255,0) 50%, rgba(255,255,255,0) 100%);
                pointer-events: none; border-radius: 2px; border: 1px solid rgba(255,255,255,0.15); z-index: 3;
            }
            #${COVER_ID} {
                width: var(--cover-art-size); height: var(--cover-art-size); object-fit: cover;
                background-color: #000; border: 1px solid rgba(255,255,255,0.8); display: block;
                position: relative; z-index: 2;
            }

            #player-cd-wrapper {
                position: absolute; top: 4px; left: 22px; width: var(--cover-art-size); height: var(--cover-art-size);
                z-index: 1; transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1); transform: translateX(0%);
                pointer-events: none; will-change: transform;
            }
            #${DISPLAY_BOX_ID}.playing #player-cd-wrapper { transform: translateX(40%); }
            #player-cd-disc {
                width: 100%; height: 100%; border-radius: 50%;
                background: radial-gradient(circle at center, transparent 15%, rgba(255,255,255,0.6) 16%, transparent 22%),
                    conic-gradient(from 0deg, #d0d0d0, #f8f8f8, #b0b0b0, #f8f8f8, #d0d0d0, #f8d8d8, #d8f8d8, #d8d8f8, #d0d0d0, #f8f8f8, #b0b0b0, #f8f8f8, #d0d0d0);
                border: 1px solid rgba(0,0,0,0.3); box-shadow: inset 0 0 0 2px rgba(255,255,255,0.2), 2px 2px 5px rgba(0,0,0,0.4);
                animation: cd-spin 3s linear infinite; animation-play-state: paused; position: relative; will-change: transform;
            }
            #${DISPLAY_BOX_ID}.playing #player-cd-disc { animation-play-state: running; }
            #player-cd-disc::before {
                content: ""; position: absolute; top: 32%; left: 32%; width: 36%; height: 36%; border-radius: 50%;
                border: 1px solid rgba(0,0,0,0.15); box-shadow: inset 0 0 4px rgba(0,0,0,0.1); pointer-events: none;
            }
            #player-cd-disc::after {
                content: ""; position: absolute; top: 39%; left: 39%; width: 22%; height: 22%; background-color: #1a1a1a;
                border-radius: 50%; border: 1px solid rgba(0,0,0,0.6); box-shadow: inset 0px 2px 4px rgba(0,0,0,0.8), 0 0 2px rgba(255,255,255,0.4); pointer-events: none;
            }
            @keyframes cd-spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

            #player-info-container { display: flex; flex-direction: column; justify-content: center; flex-grow: 1; min-width: 0; padding: 4px 0; }
            .${TITLE_LINE_WRAPPER_CLASS} { display: flex; align-items: center; margin-bottom: 2px; gap: 6px; }
            #${TITLE_ID} { font-size: 18px; font-weight: normal; margin: 0; line-height: 1.2; color: #2b2b36; text-shadow: 1px 1px 0 #fff; letter-spacing: -0.5px; }
            #${YOUTUBE_LINK_ID} { opacity: 0.5; transition: opacity 0.2s; }
            #${YOUTUBE_LINK_ID}:hover { opacity: 1; }
            #${YOUTUBE_LINK_ID} img { width: 16px; filter: grayscale(100%); }
            #${ARTIST_ID} { font-size: 14px; margin: 0; color: var(--text-secondary); font-style: italic; }

            #${PROGRESS_BAR_CONTAINER_ID} {
                width: 100%; display: flex; align-items: center; gap: 10px; margin: 16px 0;
                background: rgba(255,255,255,0.4); padding: 6px 4px; border-radius: 4px; border: 1px solid rgba(255,255,255,0.6);
            }
            #${CURRENT_TIME_ID}, #${DURATION_ID} { font-size: 11px; color: #666; font-family: 'Verdana', sans-serif; min-width: 3em; text-align: center; }

            #player-controls-container { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 16px; margin-top: auto; }
            #player-controls { display: flex; justify-content: center; align-items: center; gap: 8px; }
            .${PLAYER_CONTROL_BUTTON_CLASS} {
                background: linear-gradient(to bottom, #ffffff, #c8d4e6); border: 1px solid #6f8db3;
                border-radius: 4px; box-shadow: inset 1px 1px 0 #ffffff; cursor: pointer; display: inline-flex;
                justify-content: center; align-items: center; width: var(--button-size); height: var(--button-size);
                transition: transform 0.1s, box-shadow 0.1s; padding: 0;
            }
            .${PLAYER_CONTROL_BUTTON_CLASS}:hover { transform: translateY(-1px); box-shadow: 0 3px 5px rgba(0,0,0,0.2), inset 0 1px 0 #fff; }
            .${PLAYER_CONTROL_BUTTON_CLASS}:active { transform: translateY(1px); background: linear-gradient(to bottom, #c8d4e6, #ffffff); box-shadow: inset 1px 1px 3px rgba(0,0,0,0.25); }
            .${PLAYER_CONTROL_BUTTON_CLASS} img { width: 55%; height: 55%; opacity: 0.8; transition: opacity 0.2s; }
            .${PLAYER_CONTROL_BUTTON_CLASS}:hover img { opacity: 1; filter: brightness(0.8); }

            #${PLAY_PAUSE_BUTTON_ID} { width: 42px; height: 42px; }
            .player-repeat-button, .player-shuffle-button, .player-favorite-button { width: 26px; height: 26px; background: transparent; border: none; box-shadow: none; }
            .player-repeat-button:hover, .player-shuffle-button:hover, .player-favorite-button:hover { background: rgba(255,255,255,0.5); box-shadow: 0 0 0 1px rgba(0,0,0,0.1); }
            .player-repeat-button.repeat-active, .player-shuffle-button.shuffle-active { background: #fff; box-shadow: inset 1px 1px 2px rgba(0,0,0,0.2); }

            #${VOLUME_CONTAINER_ID} { display: flex; align-items: center; gap: 8px; }
            #${VOLUME_ICON_ID} { width: 16px; opacity: 0.5; }
            #${VOLUME_PERCENTAGE_ID} { font-size: 11px; color: #777; width: 30px; text-align: right; }
            #${VOLUME_SLIDER_ID} { width: 70px; }

            input[type="range"] { -webkit-appearance: none; appearance: none; background: transparent; cursor: pointer; width: 100%; outline: none; height: 16px; padding: 0; margin: 0; }
            input[type="range"]::-webkit-slider-runnable-track { height: 6px; background: var(--surface-inset); border-radius: 3px; box-shadow: inset 1px 1px 2px rgba(0,0,0,0.15); border-bottom: 1px solid rgba(255,255,255,0.8); }
            input[type="range"]::-moz-range-track { height: 6px; background: var(--surface-inset); border-radius: 3px; box-shadow: inset 1px 1px 2px rgba(0,0,0,0.15); border-bottom: 1px solid rgba(255,255,255,0.8); }
            input[type="range"]::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; margin-top: -5px; height: 16px; width: 16px; background: radial-gradient(circle at 30% 30%, #fff, #bbb); border: 1px solid #999; border-radius: 50%; box-shadow: 1px 1px 2px rgba(0,0,0,0.3); }
            input[type="range"]::-moz-range-thumb { height: 16px; width: 16px; background: radial-gradient(circle at 30% 30%, #fff, #bbb); border: 1px solid #999; border-radius: 50%; box-shadow: 1px 1px 2px rgba(0,0,0,0.3); }

            #player-progress-wrapper { position: relative; width: 100%; height: 16px; display: flex; align-items: center; }
            .invisible-slider { position: absolute; top: 0; left: 0; width: 100%; height: 100%; opacity: 0; z-index: 10; margin: 0; padding: 0; cursor: pointer; }

            .visual-track {
                position: absolute; left: 0; right: 0; height: 6px;
                background: linear-gradient(to bottom, #b7c7dd, #dce6f5);
                border: 1px solid #7f9db9; box-shadow: inset 1px 1px 2px rgba(0,0,0,0.2); border-radius: 3px; border-bottom: 1px solid rgba(255,255,255,0.8); pointer-events: none;
            }
            .visual-fill {
                position: absolute; left: 0; top: 50%; margin-top: -3px; height: 6px; width: 100%;
                background: linear-gradient(to bottom, #5b87c5, #2f5f9e); border-radius: 3px; transform-origin: left center;
                transform: scaleX(var(--progress-ratio, 0)); pointer-events: none; will-change: transform;
            }
            .visual-thumb {
                position: absolute; top: 50%; margin-top: -8px; width: 16px; height: 16px;
                background: radial-gradient(circle at 30% 30%, #fff, #bbb);
                border: 1px solid #999; border-radius: 50%; box-shadow: 1px 1px 2px rgba(0,0,0,0.3); pointer-events: none;
                left: calc(var(--progress-ratio, 0) * (100% - 16px)); z-index: 2;
            }
            .invisible-slider:hover ~ .visual-thumb { background: radial-gradient(circle at 30% 30%, #fff, #a0a0a0); transform: scale(1.1); }
            .invisible-slider:active ~ .visual-thumb { background: #e0e0e0; }

            #${VOLUME_SLIDER_ID}::-webkit-slider-runnable-track { background: linear-gradient(to right, #8da0b6, #8da0b6 var(--volume-percent, 50%), var(--surface-inset) var(--volume-percent, 50%)); }
            #${VOLUME_SLIDER_ID}::-moz-range-track { background: linear-gradient(to right, #8da0b6, #8da0b6 var(--volume-percent, 50%), var(--surface-inset) var(--volume-percent, 50%)); }

            #${QUEUE_CONTAINER_ID} { margin-top: 16px; transition: max-height 0.3s ease-in-out; }
            #${QUEUE_TITLE_ID} { font-size: 11px; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 1px; font-weight: bold; margin-bottom: 4px; cursor: pointer; display: flex; justify-content: space-between; padding: 0 4px; }
            #${QUEUE_LIST_ID} { list-style: none; margin: 0; padding: 0; background: #fff; border: 2px solid; border-color: #888 #eee #eee #888; box-shadow: inset 1px 1px 4px rgba(0,0,0,0.1); overflow-y: auto; scrollbar-width: thin; scrollbar-color: #a0a0a0 #f0f0f0; position: relative; }
            #${QUEUE_LIST_ID}::-webkit-scrollbar { width: 10px; }
            #${QUEUE_LIST_ID}::-webkit-scrollbar-track { background: #f0f0f0; }
            #${QUEUE_LIST_ID}::-webkit-scrollbar-thumb { background: linear-gradient(to bottom, #d0d9e6, #aabbd4); border: 1px solid #7f9db9; box-shadow: inset 1px 1px 0 rgba(0,0,0,0.1); }
            .${PLAYER_QUEUE_ITEM_CLASS} { padding: 4px 8px; font-size: 12px; cursor: pointer; color: #555; display: flex; align-items: center; gap: 4px; }
            .${PLAYER_QUEUE_ITEM_CLASS}:hover { background-color: #f0f4f8; color: #000; }
            .${PLAYER_QUEUE_ITEM_CLASS}.player-queue-item-active { background-color: var(--accent-color); color: #fff; }
            .${PLAYER_QUEUE_ITEM_CLASS}.player-queue-item-active .player-queue-item-artist { color: rgba(255,255,255,0.8); }
            .player-queue-item-title { font-weight: normal; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .player-queue-item-artist { font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; flex-shrink: 0; }
            .player-queue-empty { font-style: italic; color: #999; padding: 10px; text-align: center; }

            #${QUEUE_CONTAINER_ID}:not(.queue-collapsed) { max-height: 250px; }
            #${QUEUE_CONTAINER_ID}:not(.queue-collapsed) #${QUEUE_LIST_ID} { height: 160px; }
            #${QUEUE_CONTAINER_ID}.queue-collapsed { max-height: 20px; }
            #${QUEUE_CONTAINER_ID}.queue-collapsed #${QUEUE_LIST_ID} { display: none; }

            /* minimized state */
            #${PLAYER_ELEMENT_ID}.minimized { padding: 8px 36px 8px 12px; }
            #${PLAYER_ELEMENT_ID}.minimized #${PLAYER_MAIN_CONTENT_ID} { align-items: center; gap: 12px; }
            #${PLAYER_ELEMENT_ID}.minimized #${DISPLAY_BOX_ID} { padding: 0; margin-right: 0; box-shadow: none; border: 1px solid rgba(0,0,0,0.2); border-radius: 3px; background-color: transparent; }
            #${PLAYER_ELEMENT_ID}.minimized #${DISPLAY_BOX_ID}::before,
            #${PLAYER_ELEMENT_ID}.minimized #${DISPLAY_BOX_ID}::after,
            #${PLAYER_ELEMENT_ID}.minimized #player-cd-wrapper { display: none; }
            #${PLAYER_ELEMENT_ID}.minimized #${COVER_ID} { width: 48px; height: 48px; border: none; }
            #${PLAYER_ELEMENT_ID}.minimized #${PLAYER_RIGHT_PANEL_ID} { flex-direction: row; align-items: center; gap: 16px; }
            #${PLAYER_ELEMENT_ID}.minimized #player-info-container { flex: 0 1 180px; min-width: 0; order: 1; }
            #${PLAYER_ELEMENT_ID}.minimized #${TITLE_ID} { font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            #${PLAYER_ELEMENT_ID}.minimized #${ARTIST_ID} { font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            #${PLAYER_ELEMENT_ID}.minimized #player-controls-container { display: contents; }
            #${PLAYER_ELEMENT_ID}.minimized #player-controls { order: 2; gap: 6px; }
            #${PLAYER_ELEMENT_ID}.minimized .player-repeat-button,
            #${PLAYER_ELEMENT_ID}.minimized .player-shuffle-button,
            #${PLAYER_ELEMENT_ID}.minimized .player-favorite-button { display: none; }
            #${PLAYER_ELEMENT_ID}.minimized #${PROGRESS_BAR_CONTAINER_ID} { order: 3; flex: 1; margin: 0; background: transparent; border: none; padding: 0; }
            #${PLAYER_ELEMENT_ID}.minimized #${VOLUME_CONTAINER_ID} { order: 4; }
            #${PLAYER_ELEMENT_ID}.minimized #${QUEUE_CONTAINER_ID},
            #${PLAYER_ELEMENT_ID}.minimized #${PLAYLIST_SELECTOR_CONTAINER_ID} { display: none !important; }

            @media (max-width: 600px) {
                #${PLAYER_ELEMENT_ID}:not(.minimized) { --cover-art-size: 160px; padding: 12px; }
                #${PLAYER_ELEMENT_ID}:not(.minimized) #${PLAYER_MAIN_CONTENT_ID} { flex-direction: column; gap: 12px; align-items: center; }
                #${PLAYER_ELEMENT_ID}:not(.minimized) #${DISPLAY_BOX_ID} { width: max-content; display: block; padding: 4px 4px 4px 22px; box-sizing: border-box; }
                #${PLAYER_ELEMENT_ID}:not(.minimized) #${COVER_ID} { max-width: none; width: var(--cover-art-size); height: var(--cover-art-size); aspect-ratio: unset; }
                #${PLAYER_ELEMENT_ID}:not(.minimized) #player-info-container { text-align: center; }
                #${PLAYER_ELEMENT_ID}:not(.minimized) .${TITLE_LINE_WRAPPER_CLASS} { justify-content: center; }
                #${PLAYER_ELEMENT_ID}:not(.minimized) #player-controls-container { flex-direction: column; gap: 12px; }
                #${PLAYER_ELEMENT_ID}:not(.minimized) #${PLAYLIST_SELECTOR_CONTAINER_ID} { margin-left: 0; }
                #${PLAYER_ELEMENT_ID}:not(.minimized) #${VOLUME_PERCENTAGE_ID} { display: none; }
                #${PLAYER_ELEMENT_ID}.minimized #${PLAYER_RIGHT_PANEL_ID} { gap: 8px; }
                #${PLAYER_ELEMENT_ID}.minimized #player-info-container { flex: 1; }
                #${PLAYER_ELEMENT_ID}.minimized #${PROGRESS_BAR_CONTAINER_ID},
                #${PLAYER_ELEMENT_ID}.minimized #${VOLUME_CONTAINER_ID} { display: none; }
            }
        `;
        document.head.appendChild(style);
    }

    function loadYouTubeAPI() {
        return new Promise((resolve, reject) => {
            if (typeof YT !== 'undefined' && typeof YT.Player !== 'undefined') {
                resolve();
                return;
            }

            const existingScript = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');

            window.onYouTubeIframeAPIReady = () => {
                delete window.onYouTubeIframeAPIReady;
                resolve();
            };

            if (existingScript) {
                let attempts = 0;
                const poll = setInterval(() => {
                    if (typeof YT !== 'undefined' && typeof YT.Player !== 'undefined') {
                        clearInterval(poll);
                        delete window.onYouTubeIframeAPIReady;
                        resolve();
                    } else if (++attempts > 100) {
                        clearInterval(poll);
                        reject(new Error('YouTube IFrame API timed out'));
                    }
                }, 100);
                return;
            }

            const tag     = document.createElement('script');
            tag.src       = "https://www.youtube.com/iframe_api";
            tag.onerror   = (err) => { delete window.onYouTubeIframeAPIReady; reject(err); };
            const first   = document.getElementsByTagName('script')[0];
            (first?.parentNode || document.head).insertBefore(tag, first ?? null);
        });
    }

    async function initializeMusicPlayer() {
        try {
            const playerFragment = createPlayerElements();

            refreshPlaylistsUI();

            const initialSongs = PLAYLISTS_DATA[0]?.songs.length
                ? PLAYLISTS_DATA[0].songs.map(d => new Song(d.title, d.artist, d.coverLink, d.videoIds || d.videoId))
                : [];
            originalSongOrderForCurrentPlaylist = [...initialSongs];
            playlist = new Playlist(initialSongs);

            const anchor         = document.getElementById("game_window");
            const targetParent   = anchor?.parentNode ?? document.body;
            const insertBefore   = anchor ? anchor.nextSibling : null;
            targetParent.insertBefore(playerFragment, insertBefore);

            injectPlayerStyles();
            bindUIEventListeners();
            updateUI();

            await loadYouTubeAPI();

            const playerDiv = document.getElementById(YOUTUBE_PLAYER_DIV_ID);
            if (!playerDiv) throw new Error(`Element '${YOUTUBE_PLAYER_DIV_ID}' not found.`);

            ytPlayer = new YT.Player(YOUTUBE_PLAYER_DIV_ID, {
                height: '1', width: '1',
                playerVars: { playsinline: 1, autoplay: 0, controls: 0, disablekb: 1, modestbranding: 1, origin: window.location.origin },
                events: { onReady: onPlayerReady, onStateChange: onPlayerStateChange, onError: onPlayerError }
            });

        } catch {
            if (titleElement)  titleElement.textContent  = "Error";
            if (artistElement) artistElement.textContent = "Could not load player.";
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeMusicPlayer);
    } else {
        initializeMusicPlayer();
    }

})();
