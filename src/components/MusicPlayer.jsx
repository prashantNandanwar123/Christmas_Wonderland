import { useState } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Music,
  ChevronDown,
} from "lucide-react";
const fmt = (s) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
export default function MusicPlayer({ audio: a }) {
  const [mini, setMini] = useState(true);
  const Bars = () => (
    <div className="flex h-5 items-end gap-0.5" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className="w-1 rounded bg-gold"
          style={{
            height: "20%",
            animation: a.playing
              ? `bar ${0.5 + i * 0.15}s ease-in-out infinite`
              : "none",
          }}
        />
      ))}
    </div>
  );
  return (
    <aside
      id="music"
      className="fixed bottom-4 right-4 z-40"
      aria-label="Christmas music player"
    >
      {mini ? (
        <button
          onClick={() => setMini(false)}
          aria-label="Open music player"
          className="glass glow flex items-center gap-2 rounded-full p-3 pr-4 text-amber-200"
        >
          <Music className="text-gold" />
          <Bars />
        </button>
      ) : (
        <div className="glass glow w-[min(21rem,calc(100vw-2rem))] rounded-[1.6rem] p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bars />
              <span className="text-xs uppercase tracking-[.2em] text-amber-200">
                Now playing
              </span>
            </div>
            <button onClick={() => setMini(true)} aria-label="Minimize">
              <ChevronDown />
            </button>
          </div>
          <p className="mt-2 truncate font-display text-lg">
            {a.current.title}
          </p>
          <div className="mt-2 h-1.5 rounded bg-white/15">
            <div
              className="h-full rounded bg-gradient-to-r from-amber-200 to-amber-500 transition-all"
              style={{ width: `${a.duration ? (a.progress / a.duration) * 100 : 0}%` }}
            />
          </div>
          <div className="mt-1 flex justify-between text-xs text-white/60">
            <span>{fmt(a.progress)}</span>
            <span>{fmt(a.duration)}</span>
          </div>
          <div className="mt-2 flex items-center justify-center gap-4">
            <button onClick={a.prev} aria-label="Previous">
              <SkipBack />
            </button>
            <button
              onClick={a.toggle}
              aria-label={a.playing ? "Pause" : "Play"}
              className="rounded-full bg-amber-200 p-3 text-[#142039] transition hover:scale-105"
            >
              {a.playing ? <Pause /> : <Play />}
            </button>
            <button onClick={a.next} aria-label="Next">
              <SkipForward />
            </button>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <button
              onClick={() => a.setMuted(!a.muted)}
              aria-label={a.muted ? "Unmute" : "Mute"}
            >
              {a.muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step=".05"
              value={a.volume}
              onChange={(e) => a.setVolume(+e.target.value)}
              aria-label="Volume"
              className="w-full accent-yellow-400"
            />
          </div>
          <ul className="mt-3 max-h-28 overflow-auto text-sm">
            {a.playlist.map((s, i) => (
              <li key={s.title}>
                <button
                  onClick={() => a.seek(i)}
                  className={`w-full truncate rounded-lg px-3 py-2 text-left text-xs transition hover:bg-white/10 ${i === a.index ? "bg-amber-100/10 text-amber-200" : "text-white/65"}`}
                >
                  {i + 1}. {s.title}
                </button>
              </li>
            ))}
          </ul>
          {a.error && (
            <p className="mt-2 text-xs text-red-300" role="alert">
              {a.error}
            </p>
          )}
        </div>
      )}
    </aside>
  );
}
