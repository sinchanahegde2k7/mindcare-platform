import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

const AudioContext = createContext(null);

export function AudioProvider({ children }) {
  const audioRef = useRef(null);
  const [tracks, setTracks] = useState([]);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.75);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [sleepMinutes, setSleepMinutes] = useState(0);
  const [sleepRemainingSec, setSleepRemainingSec] = useState(0);

  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const onLoadedMetadata = () => setDuration(audio.duration || 0);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (sleepRemainingSec <= 0) return;
    const timer = setInterval(() => {
      setSleepRemainingSec((prev) => {
        if (prev <= 1) {
          if (audioRef.current) audioRef.current.pause();
          setIsPlaying(false);
          setSleepMinutes(0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [sleepRemainingSec]);

  const playTrack = useCallback(async (track, trackList = null) => {
    if (trackList) setTracks(trackList);
    const audio = audioRef.current;
    if (!audio || !track) return;

    if (currentTrack?.id !== track.id) {
      audio.src = track.audio_url;
      audio.currentTime = 0;
      setCurrentTrack(track);
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, [currentTrack]);

  const togglePlayPause = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  }, [currentTrack, isPlaying]);

  const stopAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.removeAttribute("src");
      audioRef.current.load();
    }
    setCurrentTrack(null);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setSleepMinutes(0);
    setSleepRemainingSec(0);
  }, []);

  const seekTo = useCallback((seconds) => {
    if (audioRef.current && !Number.isNaN(seconds)) {
      audioRef.current.currentTime = seconds;
      setCurrentTime(seconds);
    }
  }, []);

  const playNext = useCallback(() => {
    if (!tracks.length) return;
    if (!currentTrack) {
      playTrack(tracks[0]);
      return;
    }
    const idx = tracks.findIndex((t) => t.id === currentTrack.id);
    const next = idx === -1 ? tracks[0] : tracks[(idx + 1) % tracks.length];
    playTrack(next);
  }, [tracks, currentTrack, playTrack]);

  const playPrevious = useCallback(() => {
    if (!tracks.length) return;
    if (!currentTrack) {
      playTrack(tracks[0]);
      return;
    }
    const idx = tracks.findIndex((t) => t.id === currentTrack.id);
    const prev = idx === -1 ? tracks[0] : tracks[(idx - 1 + tracks.length) % tracks.length];
    playTrack(prev);
  }, [tracks, currentTrack, playTrack]);

  const startSleepTimer = useCallback((minutes) => {
    setSleepMinutes(minutes);
    setSleepRemainingSec(minutes > 0 ? minutes * 60 : 0);
  }, []);

  return (
    <AudioContext.Provider
      value={{
        tracks,
        setTracks,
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
        stopAudio,
        seekTo,
        playNext,
        playPrevious,
        startSleepTimer,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error("useAudio must be used within AudioProvider");
  return ctx;
}
