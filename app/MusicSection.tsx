"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, Pause, Play, SkipBack, SkipForward } from "lucide-react";

import { musicArtists } from "@/data/music";

const musicQueue = musicArtists.flatMap((artist) =>
  artist.tracks.map((track) => ({
    ...track,
    artistName: artist.name,
    artistInitials: artist.initials,
  }))
);

const initialPlayerColor = "hsl(142 32% 72%)";

const artistTrackOffsets = musicArtists.map((_, artistIndex) =>
  musicArtists
    .slice(0, artistIndex)
    .reduce((count, artist) => count + artist.tracks.length, 0)
);

function formatTime(seconds: number) {
  const safeSeconds = Number.isFinite(seconds)
    ? Math.max(0, Math.floor(seconds))
    : 0;
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = String(safeSeconds % 60).padStart(2, "0");
  return `${minutes}:${remainder}`;
}

function getPlayerColor(red: number, green: number, blue: number) {
  const channels = [red, green, blue].map((channel) => channel / 255);
  const maximum = Math.max(...channels);
  const minimum = Math.min(...channels);
  const delta = maximum - minimum;
  const lightness = (maximum + minimum) / 2;
  const saturation =
    delta === 0 ? 0 : delta / (1 - Math.abs(2 * lightness - 1));
  let hue = 0;

  if (delta > 0) {
    if (maximum === channels[0]) {
      hue = 60 * (((channels[1] - channels[2]) / delta) % 6);
    } else if (maximum === channels[1]) {
      hue = 60 * ((channels[2] - channels[0]) / delta + 2);
    } else {
      hue = 60 * ((channels[0] - channels[1]) / delta + 4);
    }
  }

  const adaptedHue = saturation < 0.08 ? 142 : (hue + 360) % 360;
  const adaptedSaturation = Math.round(
    Math.max(0.32, Math.min(0.62, saturation)) * 100
  );
  return `hsl(${Math.round(adaptedHue)} ${adaptedSaturation}% 72%)`;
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
          sizes="(max-width: 650px) 88px, 132px"
          onError={() => setUnavailable(true)}
        />
      )}
      <span className="music-portrait-caption">ARTIST PORTRAIT</span>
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
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playerColor, setPlayerColor] = useState(initialPlayerColor);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [isMvVisible, setIsMvVisible] = useState(true);
  const [playerError, setPlayerError] = useState("");
  const [coverAvailable, setCoverAvailable] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const currentTrackIndexRef = useRef(currentTrackIndex);
  const loadedVideoRef = useRef("");
  const currentTrack = musicQueue[currentTrackIndex];
  const playerBackground = playerColor;
  const safeCurrentTime = Number.isFinite(currentTime)
    ? Math.max(0, currentTime)
    : 0;
  const safeDuration = Number.isFinite(duration) ? Math.max(0, duration) : 0;
  const previousTrack = musicQueue[currentTrackIndex - 1];
  const nextTrack = musicQueue[currentTrackIndex + 1];

  currentTrackIndexRef.current = currentTrackIndex;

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

  function playTrack(index: number) {
    const selectedTrack = musicQueue[index];
    if (!selectedTrack) return;

    const video = videoRef.current;
    const isCurrentTrack = currentTrackIndexRef.current === index;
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
  }, [isPlayerOpen]);

  useEffect(() => {
    let active = true;
    setCoverAvailable(true);
    setPlayerColor(initialPlayerColor);

    const image = new window.Image();
    image.onload = () => {
      if (!active) return;
      const canvas = document.createElement("canvas");
      canvas.width = 24;
      canvas.height = 24;
      const context = canvas.getContext("2d");
      if (!context) return;
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      const colors = new Map<string, number>();
      for (let index = 0; index < pixels.length; index += 4) {
        if ((pixels[index + 3] ?? 0) < 128) continue;
        const red = Math.floor((pixels[index] ?? 0) / 32) * 32;
        const green = Math.floor((pixels[index + 1] ?? 0) / 32) * 32;
        const blue = Math.floor((pixels[index + 2] ?? 0) / 32) * 32;
        const color = `${red}, ${green}, ${blue}`;
        colors.set(color, (colors.get(color) ?? 0) + 1);
      }
      const dominant = [...colors.entries()].sort(
        (first, second) => second[1] - first[1]
      )[0];
      if (dominant) {
        const [red = 0, green = 0, blue = 0] = dominant[0]
          .split(",")
          .map(Number);
        setPlayerColor(getPlayerColor(red, green, blue));
      }
    };
    image.onerror = () => {
      if (active) setCoverAvailable(false);
    };
    image.src = currentTrack.cover;

    return () => {
      active = false;
      image.onload = null;
      image.onerror = null;
    };
  }, [currentTrack.cover]);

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

        <div
          className="music-library"
          role="region"
          aria-label="Music artists, scroll horizontally"
          tabIndex={0}
        >
          {musicArtists.map((artist, artistIndex) => (
            <article
              className="music-artist"
              data-reveal={artistIndex % 2 === 0 ? "from-left" : "from-right"}
              key={artist.name}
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
              </div>

              <ol className="music-tracklist">
                {artist.tracks.map((track, trackIndex) => {
                  const queueIndex = artistTrackOffsets[artistIndex] + trackIndex;
                  return (
                    <li data-reveal key={track.title}>
                      <button
                        type="button"
                        className="music-track"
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
                        <span className="music-track-title">{track.title}</span>
                        <span className="music-track-action" aria-hidden="true">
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
      </div>

      <div
        className="music-now-playing"
        style={
          {
            background: playerBackground,
            "--player-surface": playerBackground,
          } as CSSProperties
        }
        hidden={!isPlayerOpen}
        role="dialog"
        aria-modal={isPlayerOpen}
        aria-label={`Now playing ${currentTrack.title} by ${currentTrack.artistName}`}
      >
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

          <div className="music-video-stage" style={{ backgroundColor: playerColor }}>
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
          </div>

          <div className="music-now-playing-controls">
            <div className="music-now-playing-toolbar">
              <div className="music-now-playing-track">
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
                style={{ accentColor: playerColor }}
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
