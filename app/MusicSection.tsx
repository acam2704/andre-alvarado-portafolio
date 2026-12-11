"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  SkipBack,
  SkipForward,
} from "lucide-react";

import { musicArtists } from "@/data/music";

const musicQueue = musicArtists.flatMap((artist) =>
  artist.tracks.map((track) => ({
    ...track,
    artistName: artist.name,
    artistInitials: artist.initials,
  }))
);

const artistTrackOffsets = musicArtists.map((_, artistIndex) =>
  musicArtists
    .slice(0, artistIndex)
    .reduce((count, artist) => count + artist.tracks.length, 0)
);

const artistSlides = [
  {
    artist: musicArtists[musicArtists.length - 1],
    artistIndex: musicArtists.length - 1,
    isClone: true,
  },
  ...musicArtists.map((artist, artistIndex) => ({
    artist,
    artistIndex,
    isClone: false,
  })),
  { artist: musicArtists[0], artistIndex: 0, isClone: true },
];

function formatTime(seconds: number) {
  const safeSeconds = Number.isFinite(seconds)
    ? Math.max(0, Math.floor(seconds))
    : 0;
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = String(safeSeconds % 60).padStart(2, "0");
  return `${minutes}:${remainder}`;
}

function ArtistPortrait({
  artist,
}: {
  artist: (typeof musicArtists)[number];
}) {
  const [unavailable, setUnavailable] = useState(false);

  return (
    <div className="music-artist-portrait">
      {unavailable ? (
        <span className="music-artist-placeholder" aria-hidden="true">
          {artist.initials}
        </span>
      ) : (
        <Image
          src={artist.cover}
          alt={`${artist.name} portrait`}
          fill
          quality={95}
          sizes="(max-width: 650px) 768px, (max-width: 900px) 708px, 1080px"
          onError={() => setUnavailable(true)}
        />
      )}
    </div>
  );
}

function TrackCover({
  cover,
  initials,
  compact = false,
}: {
  cover: string;
  initials: string;
  compact?: boolean;
}) {
  const [unavailable, setUnavailable] = useState(false);

  return (
    <span
      className={`music-track-cover${compact ? " music-track-cover-compact" : ""}`}
      aria-hidden="true"
    >
      {unavailable ? (
        <span className="music-track-placeholder">{initials}</span>
      ) : (
        <Image
          src={cover}
          alt=""
          fill
          quality={95}
          sizes={compact ? "64px" : "96px"}
          onError={() => setUnavailable(true)}
        />
      )}
    </span>
  );
}

function AdjacentTrackButton({
  direction,
  track,
  disabled,
  onClick,
}: {
  direction: "previous" | "next";
  track: (typeof musicQueue)[number] | undefined;
  disabled: boolean;
  onClick: () => void;
}) {
  const isPrevious = direction === "previous";
  const directionLabel = isPrevious ? "PREVIOUS" : "NEXT";

  return (
    <button
      type="button"
      className={`music-adjacent-track music-adjacent-track-${direction}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={
        track
          ? `${isPrevious ? "Play previous" : "Play next"} ${track.title} by ${track.artistName}`
          : isPrevious
            ? "No previous song"
            : "No next song"
      }
      title={track ? `${directionLabel}: ${track.title}` : undefined}
    >
      {isPrevious && <SkipBack size={13} aria-hidden="true" />}
      {isPrevious && track && (
        <TrackCover
          key={track.cover}
          cover={track.cover}
          initials={track.artistInitials}
          compact
        />
      )}
      <span className="music-adjacent-track-copy">
        <span className="music-adjacent-track-direction">{directionLabel}</span>
        <span className="music-adjacent-track-title">
          {track?.title ?? (isPrevious ? "First track" : "End of queue")}
        </span>
      </span>
      {!isPrevious && track && (
        <TrackCover
          key={track.cover}
          cover={track.cover}
          initials={track.artistInitials}
          compact
        />
      )}
      {!isPrevious && <SkipForward size={13} aria-hidden="true" />}
    </button>
  );
}

export default function MusicSection() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [activeArtistIndex, setActiveArtistIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [isMvVisible, setIsMvVisible] = useState(true);
  const [playerError, setPlayerError] = useState("");
  const [coverAvailable, setCoverAvailable] = useState(true);
  const [transitionCover, setTransitionCover] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);
  const musicLibraryRef = useRef<HTMLDivElement>(null);
  const currentTrackIndexRef = useRef(currentTrackIndex);
  const loadedVideoRef = useRef("");
  const trackTransitionTimeoutRef = useRef<number | undefined>(undefined);
  const currentTrack = musicQueue[currentTrackIndex];
  const safeCurrentTime = Number.isFinite(currentTime)
    ? Math.max(0, currentTime)
    : 0;
  const safeDuration = Number.isFinite(duration) ? Math.max(0, duration) : 0;
  const previousTrack = musicQueue[currentTrackIndex - 1];
  const nextTrack = musicQueue[currentTrackIndex + 1];
  const previousArtistIndex =
    (activeArtistIndex + musicArtists.length - 1) % musicArtists.length;
  const nextArtistIndex = (activeArtistIndex + 1) % musicArtists.length;
  const previousArtistSlideIndex =
    activeArtistIndex === 0 ? 0 : activeArtistIndex;
  const nextArtistSlideIndex =
    activeArtistIndex === musicArtists.length - 1
      ? artistSlides.length - 1
      : activeArtistIndex + 2;

  currentTrackIndexRef.current = currentTrackIndex;

  useEffect(() => {
    const library = musicLibraryRef.current;
    if (!library) return;

    const artists = Array.from(
      library.querySelectorAll<HTMLElement>(".music-artist")
    );
    const firstArtist = artists[0];
    const firstRealArtist = artists[1];
    if (!firstArtist || !firstRealArtist) return;

    library.scrollLeft =
      firstRealArtist.offsetLeft -
      firstArtist.offsetLeft -
      (library.clientWidth - firstRealArtist.offsetWidth) / 2;

    const getClosestArtistIndex = () => {
      const libraryCenter = library.scrollLeft + library.clientWidth / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      artists.forEach((artist, index) => {
        const artistCenter =
          artist.offsetLeft -
          firstArtist.offsetLeft +
          artist.offsetWidth / 2;
        const distance = Math.abs(artistCenter - libraryCenter);
        if (distance < closestDistance) {
          closestIndex = index;
          closestDistance = distance;
        }
      });

      return closestIndex;
    };

    const updateActiveArtist = () => {
      const slideIndex = getClosestArtistIndex();
      const artistIndex =
        (slideIndex - 1 + musicArtists.length) % musicArtists.length;
      setActiveArtistIndex((current) =>
        current === artistIndex ? current : artistIndex
      );
    };

    let scrollEndTimeout: number | undefined;
    const handleScroll = () => {
      updateActiveArtist();
      window.clearTimeout(scrollEndTimeout);
      scrollEndTimeout = window.setTimeout(() => {
        const slideIndex = getClosestArtistIndex();
        const destinationIndex =
          slideIndex === 0
            ? artists.length - 2
            : slideIndex === artists.length - 1
              ? 1
              : -1;
        const destination = artists[destinationIndex];
        if (!destination) return;

        library.scrollLeft =
          destination.offsetLeft -
          firstArtist.offsetLeft -
          (library.clientWidth - destination.offsetWidth) / 2;
        updateActiveArtist();
      }, 120);
    };

    library.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateActiveArtist);
    updateActiveArtist();

    return () => {
      window.clearTimeout(scrollEndTimeout);
      library.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateActiveArtist);
    };
  }, []);

  function scrollToArtist(index: number) {
    const library = musicLibraryRef.current;
    const artist = library?.querySelectorAll<HTMLElement>(".music-artist")[index];
    const firstArtist = library?.querySelector<HTMLElement>(".music-artist");
    if (!library || !artist || !firstArtist) return;

    const left =
      artist.offsetLeft -
      firstArtist.offsetLeft -
      (library.clientWidth - artist.offsetWidth) / 2;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? "auto"
      : "smooth";
    library.scrollTo({ left, behavior });
  }

  function reportPlaybackError(error: unknown) {
    setIsPlaying(false);
    setPlayerError(
      error instanceof DOMException && error.name === "NotAllowedError"
        ? "Playback was blocked by the browser. Press play to try again."
        : "This local video could not be played."
    );
  }

  function startPlayback(video: HTMLVideoElement) {
    const playback = video.play();
    void playback.catch((error: unknown) => {
      if (error instanceof DOMException && error.name === "AbortError") return;
      reportPlaybackError(error);
    });
  }

  const clearTrackTransition = useCallback(() => {
    if (trackTransitionTimeoutRef.current !== undefined) {
      window.clearTimeout(trackTransitionTimeoutRef.current);
      trackTransitionTimeoutRef.current = undefined;
    }
    setTransitionCover("");
  }, []);

  function playTrack(index: number) {
    const selectedTrack = musicQueue[index];
    if (!selectedTrack) return;

    const video = videoRef.current;
    const previousTrack = musicQueue[currentTrackIndexRef.current];
    const isCurrentTrack = currentTrackIndexRef.current === index;

    if (!isCurrentTrack) {
      clearTrackTransition();
      if (
        previousTrack &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        setTransitionCover(previousTrack.cover);
        trackTransitionTimeoutRef.current = window.setTimeout(() => {
          trackTransitionTimeoutRef.current = undefined;
          setTransitionCover("");
        }, 420);
      }
    }

    currentTrackIndexRef.current = index;
    setCurrentTrackIndex(index);
    setIsPlayerOpen(true);
    setPlayerError("");

    if (!video) {
      setPlayerError("The local video player is not available.");
      return;
    }

    if (loadedVideoRef.current !== selectedTrack.video) {
      video.pause();
      video.src = selectedTrack.video;
      loadedVideoRef.current = selectedTrack.video;
      video.load();
      setCurrentTime(0);
      setDuration(0);
      setIsMvVisible(true);
    }

    if (!isCurrentTrack || video.paused) startPlayback(video);
  }

  function closePlayer() {
    clearTrackTransition();
    videoRef.current?.pause();
    setIsPlaying(false);
    setIsPlayerOpen(false);
  }

  useEffect(() => {
    if (!isPlayerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        clearTrackTransition();
        videoRef.current?.pause();
        setIsPlaying(false);
        setIsPlayerOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [clearTrackTransition, isPlayerOpen]);

  useEffect(() => {
    setCoverAvailable(true);
  }, [currentTrack.cover]);

  useEffect(
    () => () => {
      if (trackTransitionTimeoutRef.current !== undefined) {
        window.clearTimeout(trackTransitionTimeoutRef.current);
      }
    },
    []
  );

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setPlayerError("");
      startPlayback(video);
    } else {
      video.pause();
    }
  };

  const seek = (value: number) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(value)) return;
    video.currentTime = value;
    setCurrentTime(value);
  };

  const handleVideoEnded = () => {
    if (!videoRef.current?.ended) return;
    const nextIndex = currentTrackIndexRef.current + 1;
    if (nextIndex < musicQueue.length) {
      playTrack(nextIndex);
    } else {
      setIsPlaying(false);
    }
  };

  const handleVideoError = () => {
    const code = videoRef.current?.error?.code;
    if (code === MediaError.MEDIA_ERR_ABORTED) return;
    setIsPlaying(false);
    setPlayerError(
      code === MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED
        ? "This video format is not supported by the browser."
        : "The local video file could not be loaded."
    );
  };

  return (
    <section className="section music-section" id="music">
      <div className="wrap">
        <div className="section-head projects-head" data-reveal>
          <div>
            <p className="eyebrow">A PERSONAL NOTE / MUSIC</p>
            <h2>
              Songs that stay.
              <br />
              <em>Artists on repeat.</em>
            </h2>
          </div>
          <p className="section-note">
            A small collection of songs I return to, gathered by the artists
            behind them.
          </p>
        </div>

        <div className="music-library-controls">
          <span className="music-library-position" aria-live="polite">
            ARTIST {String(activeArtistIndex + 1).padStart(2, "0")} /{" "}
            {String(musicArtists.length).padStart(2, "0")}
          </span>
        </div>

        <div className="music-library-carousel">
          <button
            type="button"
            className="music-library-arrow"
            onClick={() => scrollToArtist(previousArtistSlideIndex)}
            aria-label={`Previous artist: ${musicArtists[previousArtistIndex].name}`}
          >
            <ChevronLeft size={19} aria-hidden="true" />
          </button>
          <div
            className="music-library"
            ref={musicLibraryRef}
            role="region"
            aria-label="Music artists; swipe or scroll horizontally to browse"
            tabIndex={0}
          >
            {artistSlides.map(({ artist, artistIndex, isClone }) => (
              <article
                className="music-artist"
                key={`${artistIndex}-${isClone ? "clone" : "artist"}`}
                aria-hidden={isClone || undefined}
              >
                <div
                  className="music-artist-backdrop"
                  style={{ backgroundImage: `url("${artist.cover}")` }}
                  aria-hidden="true"
                />
                <div className="music-artist-profile">
                  <ArtistPortrait artist={artist} />
                  <div className="music-artist-heading">
                    <span className="music-artist-index">
                      ARTIST {String(artistIndex + 1).padStart(2, "0")}
                    </span>
                    <h3>{artist.name}</h3>
                    <span className="music-track-count">
                      {String(artist.tracks.length).padStart(2, "0")} TRACK
                      {artist.tracks.length === 1 ? "" : "S"}
                    </span>
                  </div>
                  <div className="music-artist-signature">
                    <span>ARTIST SIGNATURE</span>
                    <p>{artist.signature}</p>
                  </div>
                  <p className="music-artist-reflection">
                    {artist.reflection}
                  </p>
                </div>

                <ol
                  className="music-tracklist"
                  aria-label={`${artist.name} songs`}
                  tabIndex={isClone ? -1 : 0}
                >
                  {artist.tracks.map((track, trackIndex) => {
                    const queueIndex =
                      artistTrackOffsets[artistIndex] + trackIndex;
                    return (
                      <li data-reveal key={track.title}>
                        <button
                          type="button"
                          className="music-track"
                          tabIndex={isClone ? -1 : undefined}
                          onClick={() => playTrack(queueIndex)}
                          aria-pressed={queueIndex === currentTrackIndex}
                          aria-label={`Play ${track.title} by ${artist.name}`}
                        >
                          <span className="music-track-number">
                            {String(trackIndex + 1).padStart(2, "0")}
                          </span>
                          <TrackCover
                            cover={track.cover}
                            initials={artist.initials}
                          />
                          <span className="music-track-title">
                            {track.title}
                          </span>
                          <span
                            className="music-track-action"
                            aria-hidden="true"
                          >
                            {queueIndex === currentTrackIndex && isPlaying ? (
                              <Pause size={14} fill="currentColor" />
                            ) : (
                              <Play size={14} fill="currentColor" />
                            )}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </article>
            ))}
          </div>
          <button
            type="button"
            className="music-library-arrow"
            onClick={() => scrollToArtist(nextArtistSlideIndex)}
            aria-label={`Next artist: ${musicArtists[nextArtistIndex].name}`}
          >
            <ChevronRight size={19} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="music-now-playing"
        hidden={!isPlayerOpen}
        role="dialog"
        aria-modal={isPlayerOpen}
        aria-label={`Now playing ${currentTrack.title} by ${currentTrack.artistName}`}
      >
        {isPlayerOpen && (
          <>
            <div
              className="music-player-backdrop"
              style={{ backgroundImage: `url("${currentTrack.cover}")` }}
              aria-hidden="true"
            />
            {transitionCover && (
              <div
                key={`backdrop-${currentTrackIndex}`}
                className="music-player-backdrop music-player-backdrop-exiting"
                style={{ backgroundImage: `url("${transitionCover}")` }}
                aria-hidden="true"
              />
            )}
          </>
        )}
        <div className="music-now-playing-inner">
          <header className="music-now-playing-header">
            <button
              type="button"
              className="music-back-button"
              onClick={closePlayer}
            >
              <ArrowLeft size={17} />
              <span>Back to music</span>
            </button>
            <span className="music-now-playing-label">NOW PLAYING</span>
            <button
              type="button"
              className={`music-mv-toggle${isMvVisible ? " is-active" : ""}`}
              onClick={() => setIsMvVisible((visible) => !visible)}
              aria-pressed={isMvVisible}
              aria-label={isMvVisible ? "Hide music video" : "Show music video"}
              title={isMvVisible ? "Show cover over video" : "Show video"}
            >
              MV
            </button>
          </header>

          <div className="music-video-stage">
            <video
              ref={videoRef}
              className="music-video"
              poster={currentTrack.cover}
              playsInline
              preload="none"
              onLoadedMetadata={(event) => {
                const nextDuration = event.currentTarget.duration;
                setDuration(
                  Number.isFinite(nextDuration) ? Math.max(0, nextDuration) : 0
                );
              }}
              onTimeUpdate={(event) => {
                const nextTime = event.currentTarget.currentTime;
                setCurrentTime(Number.isFinite(nextTime) ? nextTime : 0);
              }}
              onPlay={() => {
                setIsPlaying(true);
                setPlayerError("");
              }}
              onPause={() => setIsPlaying(false)}
              onEnded={handleVideoEnded}
              onError={handleVideoError}
            />
            <div
              className={`music-video-cover${isMvVisible ? "" : " is-visible"}`}
              aria-hidden="true"
            >
              {coverAvailable ? (
                <Image
                  src={currentTrack.cover}
                  alt=""
                  fill
                  quality={95}
                  sizes="(max-width: 900px) 100vw, 1080px"
                  onError={() => setCoverAvailable(false)}
                />
              ) : (
                <span className="music-video-cover-fallback">
                  {currentTrack.artistName}
                </span>
              )}
            </div>
            {transitionCover && (
              <div
                key={`video-cover-${currentTrackIndex}`}
                className="music-video-transition-cover"
                style={{ backgroundImage: `url("${transitionCover}")` }}
                aria-hidden="true"
              />
            )}
          </div>

          <div className="music-now-playing-controls">
            <div className="music-now-playing-toolbar">
              <div className="music-now-playing-track" key={currentTrackIndex}>
                <span className="music-player-kicker">
                  {isPlaying ? "NOW PLAYING" : "SELECTED TRACK"}
                </span>
                <h2>{currentTrack.title}</h2>
                <p>{currentTrack.artistName}</p>
              </div>
              <div className="music-player-transport">
                <AdjacentTrackButton
                  direction="previous"
                  track={previousTrack}
                  disabled={!previousTrack}
                  onClick={() => playTrack(currentTrackIndex - 1)}
                />
                <button
                  type="button"
                  className="music-player-toggle"
                  onClick={togglePlayback}
                  aria-label={isPlaying ? "Pause song" : "Play song"}
                >
                  {isPlaying ? (
                    <Pause size={18} fill="currentColor" />
                  ) : (
                    <Play size={18} fill="currentColor" />
                  )}
                </button>
                <AdjacentTrackButton
                  direction="next"
                  track={nextTrack}
                  disabled={!nextTrack}
                  onClick={() => playTrack(currentTrackIndex + 1)}
                />
              </div>
            </div>

            <div className="music-player-progress">
              <span>{formatTime(currentTime)}</span>
              <input
                type="range"
                min={0}
                max={Math.max(safeDuration, 1)}
                step={0.1}
                value={safeDuration ? Math.min(safeCurrentTime, safeDuration) : 0}
                onChange={(event) => seek(event.currentTarget.valueAsNumber)}
                disabled={safeDuration === 0}
                aria-label="Video progress"
              />
              <span>{formatTime(duration)}</span>
            </div>

            {playerError && (
              <div className="music-player-error" role="alert">
                {playerError}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
