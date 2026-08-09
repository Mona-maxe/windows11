import React, { useState, useRef, useEffect } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Music, Video, Disc } from "lucide-react";

interface MediaItem {
  id: string;
  title: string;
  artist: string;
  type: "audio" | "video";
  url: string;
  cover: string;
}

const DEFAULT_PLAYLIST: MediaItem[] = [
  {
    id: "m_1",
    title: "Synthwave Cyber Pulse",
    artist: "AL-OS Studio Synth",
    type: "audio",
    url: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=synthwave-80s-110045.mp3",
    cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "m_2",
    title: "Future Cyberpunk Loop",
    artist: "AL-Kernel Media Engine",
    type: "video",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    cover: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=400&auto=format&fit=crop",
  },
];

export const MediaPlayerApp: React.FC = () => {
  const [playlist] = useState<MediaItem[]>(DEFAULT_PLAYLIST);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);

  const audioRef = useRef<HTMLAudioElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const currentMedia = playlist[currentIndex];

  const togglePlay = () => {
    if (currentMedia.type === "audio" && audioRef.current) {
      if (isPlaying) audioRef.current.pause();
      else audioRef.current.play();
    } else if (currentMedia.type === "video" && videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % playlist.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
    setIsPlaying(true);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 text-slate-100 font-sans select-none overflow-hidden">
      {/* Media Canvas Area */}
      <div className="flex-1 bg-slate-950 flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {currentMedia.type === "video" ? (
          <video
            ref={videoRef}
            src={currentMedia.url}
            onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime || 0)}
            onLoadedMetadata={() => setDuration(videoRef.current?.duration || 0)}
            className="w-full h-full object-contain rounded-2xl shadow-2xl"
          />
        ) : (
          <div className="flex flex-col items-center text-center">
            {/* Spinning Disc Cover */}
            <div className={`relative mb-6 ${isPlaying ? "animate-spin-slow" : ""}`}>
              <img
                src={currentMedia.cover}
                alt={currentMedia.title}
                className="w-44 h-44 rounded-full object-cover border-4 border-slate-800 shadow-2xl shadow-violet-600/30"
              />
              <div className="absolute inset-0 m-auto w-10 h-10 rounded-full bg-slate-950 border-4 border-slate-800 flex items-center justify-center">
                <Disc className="w-4 h-4 text-violet-400" />
              </div>
            </div>

            <h3 className="text-lg font-bold text-slate-100">{currentMedia.title}</h3>
            <p className="text-xs text-violet-400 font-mono mt-1">{currentMedia.artist}</p>

            <audio
              ref={audioRef}
              src={currentMedia.url}
              onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime || 0)}
              onLoadedMetadata={() => setDuration(audioRef.current?.duration || 0)}
            />
          </div>
        )}
      </div>

      {/* Control Bar */}
      <div className="p-4 bg-slate-900 border-t border-slate-800 space-y-3">
        {/* Progress Bar */}
        <div className="space-y-1">
          <input
            type="range"
            min="0"
            max={duration || 100}
            value={currentTime}
            onChange={(e) => {
              const val = Number(e.target.value);
              setCurrentTime(val);
              if (currentMedia.type === "audio" && audioRef.current) audioRef.current.currentTime = val;
              if (currentMedia.type === "video" && videoRef.current) videoRef.current.currentTime = val;
            }}
            className="w-full accent-violet-500 bg-slate-800 rounded-lg h-1.5 cursor-pointer"
          />
          <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              onClick={togglePlay}
              className="p-3 rounded-2xl bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-600/30"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </button>
            <button
              onClick={handleNext}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-slate-400" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => {
                const v = Number(e.target.value);
                setVolume(v);
                if (audioRef.current) audioRef.current.volume = v;
                if (videoRef.current) videoRef.current.volume = v;
              }}
              className="w-20 accent-violet-500 bg-slate-800 rounded-lg h-1.5"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
