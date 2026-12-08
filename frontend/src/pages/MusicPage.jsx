import { useEffect, useMemo, useState } from "react";
import {
  Clock,
  Heart,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { api } from "../lib/api";
import { useAudio } from "../context/AudioContext";
import { useAuth } from "../context/AuthContext";

const MUSIC_CATEGORIES = [
  "All",
  "Peaceful Instrumental",
  "Relaxing Piano",
  "Nature Sounds",
  "Rain Sounds",
  "Ocean Waves",
  "Meditation Music",
  "Sleep Music",
  "Stress-Relief Music",
];

const FALLBACK_TRACKS = [
  {
    id: "fallback-peaceful",
    title: "Morning Mist Over Hills",
    artist: "MINDCARE Soundscape Studio",
    category: "Peaceful Instrumental",
    duration_seconds: 24,
    audio_url: "/audio/peaceful-instrumental.wav",
    description: "Warm layered harmonic pads and soft chime overtones designed for quiet reflection.",
    license_info: "CC0 / Original Royalty-Free MINDCARE Studio Audio",
  },
  {
    id: "fallback-piano",
    title: "Moonlit Keys in C Major",
    artist: "MINDCARE Soundscape Studio",
    category: "Relaxing Piano",
    duration_seconds: 24,
    audio_url: "/audio/relaxing-piano.wav",
    description: "Gentle felt-piano chord arpeggios at a slow 60 BPM tempo to invite calm.",
    license_info: "CC0 / Original Royalty-Free MINDCARE Studio Audio",
  },
  {
    id: "fallback-nature",
    title: "Quiet Forest Breeze",
    artist: "MINDCARE Soundscape Studio",
    category: "Nature Sounds",
    duration_seconds: 24,
    audio_url: "/audio/nature-sounds.wav",
    description: "Soft wind rustling through foliage paired with distant airy harmonic warmth.",
    license_info: "CC0 / Original Royalty-Free MINDCARE Studio Audio",
  },
  {
    id: "fallback-rain",
    title: "Monsoon Window Rain",
    artist: "MINDCARE Soundscape Studio",
    category: "Rain Sounds",
    duration_seconds: 24,
    audio_url: "/audio/rain-sounds.wav",
    description: "Steady filtered pink-noise rainfall that masks distracting background noise.",
    license_info: "CC0 / Original Royalty-Free MINDCARE Studio Audio",
  },
  {
    id: "fallback-ocean",
    title: "Calm Shoreline Swells",
    artist: "MINDCARE Soundscape Studio",
    category: "Ocean Waves",
    duration_seconds: 24,
    audio_url: "/audio/ocean-waves.wav",
    description: "Rhythmic rolling ocean surf rising and receding smoothly every 6 seconds.",
    license_info: "CC0 / Original Royalty-Free MINDCARE Studio Audio",
  },
  {
    id: "fallback-meditation",
    title: "Stillness Within (432 Hz Resonance)",
    artist: "MINDCARE Soundscape Studio",
    category: "Meditation Music",
    duration_seconds: 24,
    audio_url: "/audio/meditation-music.wav",
    description: "Resonant singing-bowl shimmer and warm harmonic drone for mindful breathing.",
    license_info: "CC0 / Original Royalty-Free MINDCARE Studio Audio",
  },
  {
    id: "fallback-sleep",
    title: "Starlight Drift Lullaby",
    artist: "MINDCARE Soundscape Studio",
    category: "Sleep Music",
    duration_seconds: 24,
    audio_url: "/audio/sleep-music.wav",
    description: "Ultra-soft low-pass warm tones crafted to ease the mind before sleep.",
    license_info: "CC0 / Original Royalty-Free MINDCARE Studio Audio",
  },
  {
    id: "fallback-stress",
    title: "Gentle Horizon Reset",
    artist: "MINDCARE Soundscape Studio",
    category: "Stress-Relief Music",
    duration_seconds: 24,
    audio_url: "/audio/stress-relief.wav",
    description: "Balanced acoustic-style plucked tones and soothing chords to unwind after a demanding day.",
    license_info: "CC0 / Original Royalty-Free MINDCARE Studio Audio",
  },
];

const SLEEP_OPTIONS = [0, 5, 10, 15, 30, 60];

export default function MusicPage() {
  const { isAuthenticated, isFavorite, toggleFavorite } = useAuth();
  const {
    currentTrack,
    isPlaying,
    volume,
    setVolume,
    currentTime,
    duration,
    sleepMinutes,
    sleepRemainingSec,
    playTrack,
    togglePlayPause,
    seekTo,
    playNext,
    playPrevious,
    startSleepTimer,
    setTracks: setGlobalTracks,
  } = useAudio();

  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [guestFavIds, setGuestFavIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("mindcare_music_favs") || "[]");
    } catch {
      return [];
    }
  });
  const [prevVolume, setPrevVolume] = useState(0.75);

  useEffect(() => {
    setLoading(true);
    api
      .get("/music")
      .then((res) => {
        const list = res.tracks?.length ? res.tracks : FALLBACK_TRACKS;
        setTracks(list);
        setGlobalTracks(list);
      })
      .catch(() => {
        setTracks(FALLBACK_TRACKS);
        setGlobalTracks(FALLBACK_TRACKS);
      })
      .finally(() => setLoading(false));
  }, [setGlobalTracks]);

  const checkTrackFav = (id) =>
    isAuthenticated ? isFavorite("music", id) : guestFavIds.includes(id);

  const handleToggleFav = async (id) => {
    if (isAuthenticated) {
      await toggleFavorite("music", id);
    } else {
      setGuestFavIds((prev) => {
        const updated = prev.includes(id)
          ? prev.filter((item) => item !== id)
          : [...prev, id];
        localStorage.setItem("mindcare_music_favs", JSON.stringify(updated));
        return updated;
      });
    }
  };

  const filteredTracks = useMemo(() => {
    return tracks.filter((t) => {
      if (selectedCategory !== "All" && t.category !== selectedCategory) return false;
      if (onlyFavorites && !checkTrackFav(t.id)) return false;
      return true;
    });
  }, [tracks, selectedCategory, onlyFavorites, guestFavIds, isAuthenticated, isFavorite]);

  const formatTime = (sec) => {
    if (!sec || Number.isNaN(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  const activeTrack = currentTrack || tracks[0];

  return (
    <div className="mindcare-container space-y-8 py-8 sm:py-10">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-lavender-100 px-3 py-1 text-xs font-semibold text-lavender-700">
          <Music2 className="h-3.5 w-3.5" />
          <span>Royalty-Free Calming Soundscapes</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">
          Music for Mental Wellness
        </h1>
        <p className="max-w-2xl text-sm text-slate-600">
          Listen to gentle instrumental, piano, rain, ocean, and sleep audio loops designed to
          support relaxation and mindfulness. Audio loops seamlessly and supports a built-in sleep timer.
        </p>
      </div>

      {/* Main Audio Player Card */}
      <section className="glass-card overflow-hidden border-lavender-200 bg-gradient-to-br from-white via-lavender-50/60 to-calmblue-50/70 p-6 sm:p-7">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="flex items-center gap-4 lg:col-span-5">
            <div
              className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-lavender-600 to-calmblue-500 text-white shadow-md ${
                isPlaying ? "animate-pulse" : ""
              }`}
            >
              <Music2 className="h-8 w-8" />
            </div>
            <div className="min-w-0">
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-lavender-700">
                {activeTrack?.category || "Select a Track"}
              </span>
              <h2 className="mt-1 truncate text-lg font-extrabold text-slate-900">
                {activeTrack?.title || "Choose a calming soundscape below"}
              </h2>
              <p className="truncate text-xs text-slate-500">
                {activeTrack?.artist || "MINDCARE Soundscape Studio"}
              </p>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {/* Transport Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={playPrevious}
                  disabled={!activeTrack}
                  aria-label="Previous track"
                  className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                >
                  <SkipBack className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!currentTrack && activeTrack) {
                      playTrack(activeTrack, tracks);
                    } else {
                      togglePlayPause();
                    }
                  }}
                  disabled={!activeTrack}
                  aria-label={isPlaying ? "Pause" : "Play"}
                  className="btn-primary px-6 py-2.5"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{isPlaying ? "Pause" : "Play"}</span>
                </button>
                <button
                  type="button"
                  onClick={playNext}
                  disabled={!activeTrack}
                  aria-label="Next track"
                  className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
              </div>

              {/* Volume Control */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (volume > 0) {
                      setPrevVolume(volume);
                      setVolume(0);
                    } else {
                      setVolume(prevVolume || 0.75);
                    }
                  }}
                  aria-label="Toggle mute"
                  className="rounded-lg p-1.5 text-slate-600 hover:bg-white"
                >
                  {volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.02"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  aria-label="Volume"
                  className="h-1.5 w-24 cursor-pointer accent-lavender-600"
                />
              </div>
            </div>

            {/* Seekable Progress Bar */}
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span className="w-9 text-right">{formatTime(currentTime)}</span>
              <input
                type="range"
                min="0"
                max={duration || activeTrack?.duration_seconds || 24}
                step="0.5"
                value={currentTime}
                onChange={(e) => seekTo(parseFloat(e.target.value))}
                aria-label="Track progress"
                className="h-1.5 flex-1 cursor-pointer accent-lavender-600"
              />
              <span className="w-9">{formatTime(duration || activeTrack?.duration_seconds)}</span>
            </div>

            {/* Sleep Timer */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 font-semibold text-slate-600">
                  <Clock className="h-3.5 w-3.5 text-calmblue-600" />
                  Sleep Timer:
                </span>
                {SLEEP_OPTIONS.map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => startSleepTimer(mins)}
                    className={`rounded-lg px-2.5 py-1 font-medium transition ${
                      sleepMinutes === mins
                        ? "bg-calmblue-500 text-white"
                        : "bg-white text-slate-600 hover:bg-calmblue-50"
                    }`}
                  >
                    {mins === 0 ? "Off" : `${mins}m`}
                  </button>
                ))}
              </div>
              {sleepRemainingSec > 0 && (
                <span className="font-semibold text-calmblue-700">
                  Pausing in {formatTime(sleepRemainingSec)}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {MUSIC_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? "bg-lavender-600 text-white"
                  : "bg-white text-slate-600 hover:bg-lavender-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setOnlyFavorites((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
            onlyFavorites
              ? "border-rose-300 bg-rose-50 text-rose-700"
              : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          }`}
        >
          <Heart className="h-3.5 w-3.5" fill={onlyFavorites ? "currentColor" : "none"} />
          Favourites Only
        </button>
      </div>

      {/* Track List */}
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="glass-card h-44 animate-pulse bg-white/60 p-5" />
          ))}
        </div>
      ) : filteredTracks.length === 0 ? (
        <div className="glass-card p-8 text-center text-sm text-slate-600">
          No tracks found for this filter.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredTracks.map((track) => {
            const active = currentTrack?.id === track.id;
            const fav = checkTrackFav(track.id);
            return (
              <div
                key={track.id}
                className={`glass-card flex flex-col justify-between p-5 ${
                  active ? "border-lavender-400 ring-2 ring-lavender-200" : ""
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full bg-calmblue-50 px-2.5 py-0.5 text-[11px] font-semibold text-calmblue-700">
                      {track.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleToggleFav(track.id)}
                      aria-label={fav ? "Remove favourite" : "Favourite track"}
                      className={`rounded-lg p-1.5 transition ${
                        fav
                          ? "text-rose-600 hover:bg-rose-50"
                          : "text-slate-400 hover:bg-slate-100 hover:text-rose-500"
                      }`}
                    >
                      <Heart className="h-4 w-4" fill={fav ? "currentColor" : "none"} />
                    </button>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-slate-900">{track.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {track.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="text-[11px] text-slate-400">{track.license_info.split("/")[0]}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (active) {
                        togglePlayPause();
                      } else {
                        playTrack(track, tracks);
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                      active && isPlaying
                        ? "bg-lavender-100 text-lavender-700"
                        : "bg-lavender-600 text-white hover:bg-lavender-700"
                    }`}
                  >
                    {active && isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        Playing
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        Play
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <p className="text-center text-xs text-slate-500">
        Disclaimer: Soothing music helps encourage relaxation and calm, but does not cure or treat
        medical or psychiatric conditions.
      </p>
    </div>
  );
}
