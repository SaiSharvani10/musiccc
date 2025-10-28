import React, { useRef, useState, useEffect } from "react";
import { FaStepBackward, FaStepForward, FaPlay, FaPause, FaRandom, FaRedoAlt } from "react-icons/fa";

function PodcastPlayer({
  podcast = {},
  isPlaying,
  onPlayPause,
  onNext,
  onPrevious,
  onShuffle,
  onRepeat
}) {
  const SIDEBAR_WIDTH = 255; // Set to match your sidebar's width
  const progressBarWidth = 420;
  const bubbleSize = 26;

  const audioRef = useRef();
  const [internalPlaying, setInternalPlaying] = useState(isPlaying);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.play();
      setInternalPlaying(true);
    } else {
      audio.pause();
      setInternalPlaying(false);
    }
  }, [isPlaying, podcast.audioUrl]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const setAudioTime = () => setCurrentTime(audio.currentTime);
    const setAudioDuration = () => setDuration(audio.duration);
    audio.addEventListener("timeupdate", setAudioTime);
    audio.addEventListener("loadedmetadata", setAudioDuration);
    return () => {
      audio.removeEventListener("timeupdate", setAudioTime);
      audio.removeEventListener("loadedmetadata", setAudioDuration);
    };
  }, [podcast.audioUrl]);

  function handleSeek(e) {
    const audio = audioRef.current;
    const rect = e.target.getBoundingClientRect();
    const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = percent * duration;
    setCurrentTime(audio.currentTime);
  }

  function formatTime(s) {
    if (!isFinite(s)) return "00:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m < 10 ? '0' : ''}${m}:${sec < 10 ? '0' : ''}${sec}`;
  }

  if (!podcast || !podcast.audioUrl) return null;
  return (
    <div style={{
      position: "fixed",
      left: `${SIDEBAR_WIDTH}px`,
      right: 0,
      bottom: 0,
      background: "#181a2a",
      borderTop: "2px medium black",
      padding: "20px 34px",
      display: "flex",
      alignItems: "center",
      zIndex: 999,
      minHeight: 85,
      borderTopLeftRadius: 16,
      maxWidth: `calc(100vw - ${SIDEBAR_WIDTH}px)`
    }}>
      <img
        src={podcast.imageUrl || "/images/default-cover.jpg"}
        alt=""
        style={{
          width: 50,
          height: 50,
          borderRadius: 13,
          objectFit: "cover",
          marginRight: 18,
          background: "#23233b"
        }}
      />
      <div style={{
        color: "#fff",
        flex: 1,
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 2
      }}>
        <div style={{
          fontWeight: 700,
          fontSize: "1.07rem",
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}>
          {podcast.title || "No Title"}
        </div>
        <div style={{ fontSize: "0.92rem", color: "#bfc2ea" }}>
          {podcast.category || ""}
        </div>
        <div style={{
          fontSize: "0.91rem",
          color: "#bfc2ed",
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}>
          {podcast.description || ""}
        </div>
      </div>
      {/* Time bar with bubble */}
      <div style={{
        flex: `0 0 ${progressBarWidth+50}px`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        margin: "0 14px",
        minWidth: `${progressBarWidth}px`
      }}>
        <div style={{ color: "#cfcfe0", fontSize: "0.81rem", marginBottom: 3 }}>
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>
        <div
          style={{
            width: `${progressBarWidth}px`,
            height: "15px",
            position: "relative",
            background: "#23233b",
            borderRadius: "8px",
            cursor: "pointer",
            margin: "5px 0"
          }}
          onClick={handleSeek}
        >
          {/* Progress bar fill */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              height: "100%",
              width: duration ? `${(currentTime / duration) * 100}%` : "0%",
              background: "#3a3ad2",
              borderRadius: "8px"
            }}
          />
          {/* Bubble/knob */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: duration
                ? `calc(${(currentTime / duration) * 100}% - ${bubbleSize / 2}px)`
                : `-${bubbleSize / 2}px`,
              transform: "translateY(-50%)",
              width: `${bubbleSize}px`,
              height: `${bubbleSize}px`,
              background:"#3a3ad2",
              border: "1px solid #3a3ad2",
              borderRadius: "50%",
              boxShadow: "0 1px 3px #0002",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.88rem",
              color: "#23233b",
              fontWeight: 700,
              textAlign: "center",
              pointerEvents: "none",
              zIndex: 1
            }}
          >
          </div>
        </div>
        <audio
          ref={audioRef}
          src={podcast.audioUrl}
          style={{ display: 'none' }}
        />
      </div>
      <button
        onClick={onPlayPause}
        style={{
          background: internalPlaying ? "#e53e3e" : "#3a3ad2",
          color: "#fff",
          border: "none",
          padding: "10px 16px",
          borderRadius: 13,
          fontWeight: 700,
          fontSize: "1.18rem",
          marginLeft: 16,
          marginRight: 10,
          cursor: "pointer"
        }}>
        {internalPlaying ? <FaPause /> : <FaPlay />}
      </button>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onShuffle} style={{ background: "none", border: "none", color: "#fff", fontSize: 22, cursor: "pointer" }}><FaRandom /></button>
        <button onClick={onPrevious} style={{ background: "none", border: "none", color: "#fff", fontSize: 22, cursor: "pointer" }}><FaStepBackward /></button>
        <button onClick={onNext} style={{ background: "none", border: "none", color: "#fff", fontSize: 22, cursor: "pointer" }}><FaStepForward /></button>
        <button onClick={onRepeat} style={{ background: "none", border: "none", color: "#fff", fontSize: 22, cursor: "pointer" }}><FaRedoAlt /></button>
      </div>
    </div>
  );
}

export default PodcastPlayer;
