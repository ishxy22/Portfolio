import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronDown,
  Music,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { MUSIC_TRACK } from '../data/portfolio'

export function MusicPlayerWidget() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState<number>(MUSIC_TRACK.defaultVolume)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [audioError, setAudioError] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = isMuted ? 0 : volume
  }, [volume, isMuted])

  const togglePlay = async () => {
    setHasInteracted(true)
    const audio = audioRef.current
    if (!audio || audioError) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      try {
        await audio.play()
        setIsPlaying(true)
      } catch {
        setAudioError(true)
        setIsPlaying(false)
      }
    }
  }

  const toggleMute = () => {
    setHasInteracted(true)
    setIsMuted((prev) => !prev)
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6">
      <audio
        ref={audioRef}
        src={MUSIC_TRACK.src}
        loop
        preload="metadata"
        onError={() => {
          setAudioError(true)
          setIsPlaying(false)
        }}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Inviting subtle badge before first click */}
      <AnimatePresence>
        {!hasInteracted && !isCollapsed && !audioError && (
          <motion.button
            type="button"
            onClick={togglePlay}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: [0, -3, 0] }}
            exit={{ opacity: 0, y: 4 }}
            transition={{
              opacity: { duration: 0.3 },
              y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#141414] bg-[#F4B942] px-3 py-1 text-[10.5px] font-bold text-[#141414] shadow-[2px_2px_0px_#141414]"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <Music className="h-3 w-3 text-[#D5360C]" aria-hidden="true" />
            <span>Play vibe ♪</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Error tooltip if MP3 is missing */}
      {audioError && !isCollapsed && (
        <div
          className="rounded-lg border-[1.5px] border-[#141414] bg-[#FAF4EB] px-2.5 py-1 text-[10px] font-bold text-[#D5360C] shadow-[2px_2px_0px_#141414]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          Add public/music/pani-da-rang.mp3 to play
        </div>
      )}

      <AnimatePresence mode="wait">
        {isCollapsed ? (
          /* Compact Minimized Spinning Vinyl Button */
          <motion.button
            key="music-collapsed"
            type="button"
            onClick={() => setIsCollapsed(false)}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            aria-label="Expand Pani Da Rang music player"
            title={
              audioError
                ? 'Add public/music/pani-da-rang.mp3 to play'
                : `${MUSIC_TRACK.title} — ${MUSIC_TRACK.artist}`
            }
            className="relative flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-[#141414] bg-[#FAF4EB] shadow-[3px_3px_0px_#141414] transition-transform hover:-translate-y-0.5"
          >
            <div
              style={{
                animationPlayState: isPlaying ? 'running' : 'paused',
              }}
              className="vinyl-spinning flex h-9 w-9 items-center justify-center rounded-full border-[1.5px] border-[#141414] bg-[#141414]"
            >
              <div className="flex h-4 w-4 items-center justify-center rounded-full bg-[#D5360C]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FAF4EB]" />
              </div>
            </div>
            {!hasInteracted && !audioError && (
              <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D5360C] opacity-80" />
                <span className="relative inline-flex h-3 w-3 rounded-full border border-[#141414] bg-[#D5360C]" />
              </span>
            )}
          </motion.button>
        ) : (
          /* Expanded Floating Mini Music Player Pill */
          <motion.div
            key="music-expanded"
            initial={{ y: 16, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            className="flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-full border-[1.5px] border-[#141414] bg-[#FAF4EB]/96 px-2.5 py-2 shadow-[3px_3px_0px_#141414] backdrop-blur-md sm:gap-3 sm:px-3"
          >
            {/* Mini Spinning Burnt Orange & Ink Vinyl Disc */}
            <div
              style={{
                animationPlayState: isPlaying ? 'running' : 'paused',
              }}
              className="vinyl-spinning relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#141414] bg-[#141414]"
            >
              <div className="flex h-4.5 w-4.5 items-center justify-center rounded-full border border-[#141414] bg-[#D5360C]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FAF4EB]" />
              </div>
            </div>

            {/* Track Info + 4 Dancing Equalizer Bars */}
            <div className="min-w-0 pr-0.5">
              <div className="flex items-center gap-1.5">
                <span
                  className="truncate text-xs font-extrabold text-[#141414]"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {MUSIC_TRACK.title}
                </span>

                {/* 4 tiny animated dancing equalizer bars */}
                <div className="flex h-3.5 items-end gap-[2px]" aria-hidden="true">
                  {[0, 0.16, 0.3, 0.1].map((delay, i) => (
                    <span
                      key={i}
                      style={{
                        animationDelay: `${delay}s`,
                        animationPlayState: isPlaying ? 'running' : 'paused',
                      }}
                      className={`eq-bar w-[2.5px] rounded-full bg-[#D5360C] ${
                        isPlaying ? 'h-3.5' : 'h-1.5'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <p
                className="truncate text-[9.5px] font-bold text-[#4A453F]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {MUSIC_TRACK.artist}
              </p>
            </div>

            {/* Play / Pause Button */}
            <button
              type="button"
              onClick={togglePlay}
              disabled={audioError}
              title={
                audioError
                  ? 'Add public/music/pani-da-rang.mp3 to play'
                  : isPlaying
                    ? 'Pause music'
                    : 'Play Pani Da Rang'
              }
              aria-label={isPlaying ? 'Pause Pani Da Rang' : 'Play Pani Da Rang'}
              className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#141414] bg-[#D5360C] text-[#FAF4EB] shadow-[2px_2px_0px_#141414] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {!hasInteracted && !audioError && (
                <span className="absolute -inset-1 animate-ping rounded-full bg-[#D5360C]/35" />
              )}
              {isPlaying ? (
                <Pause className="relative h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="relative h-3.5 w-3.5 translate-x-[1px]" aria-hidden="true" />
              )}
            </button>

            {/* Mute Toggle + Volume Slider (hidden on narrow phones to stay sleek) */}
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#141414]/40 bg-[#F3E8D8] text-[#141414] transition-colors hover:bg-[#F4B942]"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                aria-label="Music volume"
                onChange={(e) => {
                  const next = Number(e.target.value)
                  setVolume(next)
                  if (next > 0 && isMuted) setIsMuted(false)
                }}
                className="h-1.5 w-14 cursor-pointer accent-[#D5360C]"
              />
            </div>

            {/* Collapse / Minimize Button */}
            <button
              type="button"
              onClick={() => setIsCollapsed(true)}
              aria-label="Minimize music player"
              title="Minimize"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#141414]/40 bg-[#F3E8D8] text-[#141414] transition-colors hover:bg-[#F4B942]"
            >
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
