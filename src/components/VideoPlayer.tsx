"use client";

import { useAppContext } from '@/context/AppContext';
import Hls from 'hls.js';
import { useSearchParams } from 'next/navigation';
import { Suspense, SyntheticEvent, useEffect, useRef, useState } from 'react';
import { FaExpand, FaPause, FaPlay, FaVolumeMute, FaVolumeUp } from 'react-icons/fa';

type Props = {
    playbackId: string;
    className?: string;
    poster?: string;
};

export default function VideoPlayer(props: Props) {
    return (
        <Suspense fallback = {
            <div className={`aspect-video bg-black ${props.className ?? ''}`} />
        }>
            <VideoPlayerInner {...props} />
        </Suspense>

    );
}

function VideoPlayerInner(props: Props) {
    const {playbackId, className = '', poster} = props

    const { muted: globallyMuted, setMuted } = useAppContext();

    const searchParams = useSearchParams();
    const watchMode = searchParams.get("watch") === "1";

    const [playing, setPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [watchUnmuted, setWatchUnmuted] = useState(watchMode);

    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const muted = globallyMuted && !watchUnmuted;

    useEffect(() => {
        const video = videoRef.current;

        if (!video) {
            return;
        }

        const src = `https://stream.mux.com/${playbackId}.m3u8`;

        let hls: Hls | undefined;

        if (Hls.isSupported()) {
            hls = new Hls();
            hls.loadSource(src);
            hls.attachMedia(video);
        } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
            video.src = src;
        }

        setCurrentTime(0);

        return () => {
            hls?.destroy();
            video.removeAttribute('src');
            video.load();
        }
    }, [playbackId]);

    useEffect(() => {
        setWatchUnmuted(watchMode);
    }, [watchMode])

    useEffect(() => {
        const video = videoRef.current;
        if (video && watchMode) {
            containerRef.current?.requestFullscreen();
        }
    }, [watchMode])

    const handleVideoClick = () => {
        togglePlay();
    }

    const togglePlay = () => {
        const video = videoRef.current;
        if (!video) {
            return;
        }
        if (video.paused) {
            video.play().catch(console.error);
        } else {
            video.pause();
        }
    }

    const toggleMute = () => {
        setMuted(prev => !prev)
        setWatchUnmuted(false);
    };

    const toggleFullscreen = () => {
        if (document.fullscreenElement) {
            document.exitFullscreen();
        } else {
            containerRef.current?.requestFullscreen();
        }
    };

    const seek = (time: number) => {
        const video = videoRef.current;
        if (!video) return;

        video.currentTime = time;
        setCurrentTime(time);
    };

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);

        return `${m}:${s.toString().padStart(2, '0')}`;
    };

    const handleLoadedMetadata = (e: SyntheticEvent<HTMLVideoElement, Event>) => {
        const video = videoRef.current;
        if (!video) {
            return;
        }
        setDuration(e.currentTarget.duration);
        video.play().catch(console.error);
    }

    const handleVideoEnded = (e: any) => {
        if (muted) {
            seek(0.0);
            videoRef.current?.play();
        }
    }

    return (
        <div
          ref={containerRef}
          className={`relative group aspect-video bg-black overflow-hidden ${className}`}
        >
            <video
              ref={videoRef}
              className='w-full h-full object-contain cursor-pointer'
              playsInline
              muted={muted}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onClick={handleVideoClick}
              onTimeUpdate={e => setCurrentTime(e.currentTarget.currentTime)}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={handleVideoEnded}
            >

            </video>

            {muted && (
                <div className={`
                    absolute bottom-4 left-4
                `}>
                    <button 
                    className={`
                        bg-(--foreground2) text-white px-4
                        py-2 flex items-center gap-x-3 cursor-pointer
                    `}
                    onClick={() => toggleMute()}
                    >
                        <FaVolumeMute size={16} />
                        <span className="text-shadow-md tracking-wide">MUTED</span>
                    </button>
                </div>
            )}

            <div className="absolute w-full h-full top-0 left-0 flex justify-center items-center pointer-events-none">
                {!playing && (
                    <div className="text-white bg-(--foreground2) flex justify-center items-center p-4 rounded-full">
                        <FaPlay size={32} className="drop-shadow-xl relative left-[3]" />
                    </div>
                )}
            </div>

            {/* Controls */}
            {!muted && (
                <div
                    className={`
                        absolute bottom-0 left-0 right-0
                        flex flex-col gap-3 p-4
                        bg-linear-to-t from-black/90 to-transparent
                        text-white transition-opacity duration-200
                        ${'opacity-0 group-hover:opacity-100 focus-within:opacity-100'}
                    `}
                >
                    {/* Timeline */}
                    <input
                        type="range"
                        min={0}
                        max={duration}
                        step={0.01}
                        value={currentTime}
                        onChange={e => seek(Number(e.target.value))}
                        className="w-full h-1 cursor-pointer accent-white"
                        aria-label="Seek"
                    />

                    <div className="flex items-center gap-4">
                        <button
                            onClick={togglePlay}
                            className="cursor-pointer"
                            aria-label={playing ? 'Pause' : 'Play'}
                        >
                            {playing ? <FaPause /> : <FaPlay />}
                        </button>

                        <button
                            onClick={toggleMute}
                            className="cursor-pointer"
                            aria-label={muted ? 'Unmute' : 'Mute'}
                        >
                            {muted ? <FaVolumeMute /> : <FaVolumeUp />}
                        </button>

                        <span className="text-sm tabular-nums">
                            {formatTime(currentTime)} / {formatTime(duration)}
                        </span>

                        <button
                            onClick={toggleFullscreen}
                            className="ml-auto cursor-pointer"
                            aria-label="Toggle fullscreen"
                        >
                            <FaExpand />
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}