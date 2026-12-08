import { Music2, Pause, Play, SkipForward, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAudio } from "../context/AudioContext";

export default function MiniAudioBar() {
  const { pathname } = useLocation();
  const { tracks, currentTrack, isPlaying, togglePlayPause, playNext, stopAudio, sleepRemainingSec } =
    useAudio();

  if (!currentTrack || pathname === "/music") return null;

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-lavender-200 bg-white/95 p-3 shadow-lg backdrop-blur-md">
      <div className="flex items-center justify-between gap-3">
        <Link to="/music" className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-lavender-100 to-calmblue-100 text-lavender-700">
            <Music2 className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-slate-900">{currentTrack.title}</p>
            <p className="truncate text-[11px] text-slate-500">
              {currentTrack.category}
              {sleepRemainingSec > 0 ? ` • Sleep ${formatTimer(sleepRemainingSec)}` : ""}
            </p>
          </div>
        </Link>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPlaying ? "Pause audio" : "Play audio"}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-lavender-600 text-white hover:bg-lavender-700"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          {tracks.length > 1 && (
            <button
              type="button"
              onClick={playNext}
              aria-label="Next track"
              className="rounded-xl p-1.5 text-slate-500 hover:bg-slate-100"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stopAudio();
            }}
            aria-label="Close mini player"
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
