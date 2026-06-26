import { useEffect, useRef, useState } from 'react';
import AnimatedLetters from '../AnimatedLetters';
import './index.scss';

const tracks = [
    { title: 'Neon Skyline', artist: 'Arne Meevis', duration: 222, colors: ['#ec7c26', '#ffd700'] },
    { title: 'Pixel Rush', artist: 'Arne Meevis', duration: 198, colors: ['#36d1dc', '#5b86e5'] },
    { title: 'Midnight Code', artist: 'Arne Meevis', duration: 245, colors: ['#a445b2', '#fa4299'] },
];

const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
};

const MobileApp = () => {
    const [letterClass] = useState('text-animate');
    const [trackIndex, setTrackIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [liked, setLiked] = useState({});
    const intervalRef = useRef(null);

    const track = tracks[trackIndex];

    const goNext = () => {
        setTrackIndex((i) => (i + 1) % tracks.length);
        setProgress(0);
    };

    useEffect(() => {
        if (!isPlaying) {
            clearInterval(intervalRef.current);
            return;
        }
        intervalRef.current = setInterval(() => {
            setProgress((p) => {
                if (p + 1 >= track.duration) {
                    goNext();
                    return 0;
                }
                return p + 1;
            });
        }, 1000);
        return () => clearInterval(intervalRef.current);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isPlaying, trackIndex]);

    const goPrev = () => {
        setTrackIndex((i) => (i - 1 + tracks.length) % tracks.length);
        setProgress(0);
    };

    const selectTrack = (index) => {
        setTrackIndex(index);
        setProgress(0);
        setIsPlaying(true);
    };

    const toggleLike = () => {
        setLiked((prev) => ({ ...prev, [trackIndex]: !prev[trackIndex] }));
    };

    const seek = (event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const ratio = (event.clientX - rect.left) / rect.width;
        setProgress(Math.max(0, Math.min(track.duration, Math.round(ratio * track.duration))));
    };

    const progressPct = (progress / track.duration) * 100;

    return (
        <div className="container mobile-app-page">
            <div className="text-zone">
                <h1>
                    <AnimatedLetters
                        letterClass={letterClass}
                        strArray={['M', 'o', 'b', 'i', 'l', 'e', ' ', 'A', 'p', 'p']}
                        idx={1}
                    />
                </h1>
                <p>
                    A concept music player, built entirely in React and CSS — no native code,
                    just state and a few keyframes doing the heavy lifting.
                </p>
                <p>Press play, skip a track, hit the heart. It all actually works.</p>
            </div>

            <div className="phone-stage">
                <div className="phone">
                    <span className="phone-notch" />
                    <span className="btn power" />
                    <span className="btn volume-up" />
                    <span className="btn volume-down" />

                    <div className="screen">
                        <div className="status-bar">
                            <span className="time">9:41</span>
                            <div className="status-icons">
                                <span className="dot" />
                                <span className="dot" />
                                <span className="dot" />
                                <span className="battery">
                                    <span className="battery-fill" />
                                </span>
                            </div>
                        </div>

                        <div className="player">
                            <span className="now-playing-label">Now Playing</span>

                            <div className="art-wrapper">
                                <div
                                    className={`album-art ${isPlaying ? 'spinning' : ''}`}
                                    style={{ background: `conic-gradient(${track.colors[0]}, ${track.colors[1]}, ${track.colors[0]})` }}
                                >
                                    <span className="vinyl-hole" />
                                </div>
                                <button
                                    type="button"
                                    className={`like-btn ${liked[trackIndex] ? 'liked' : ''}`}
                                    onClick={toggleLike}
                                    aria-label="Like track"
                                >
                                    ♥
                                </button>
                            </div>

                            <h3 className="track-title">{track.title}</h3>
                            <p className="track-artist">{track.artist}</p>

                            <div className="progress-bar" onClick={seek}>
                                <div className="progress-fill" style={{ width: `${progressPct}%` }} />
                            </div>
                            <div className="time-row">
                                <span>{formatTime(progress)}</span>
                                <span>{formatTime(track.duration)}</span>
                            </div>

                            <div className="controls">
                                <button type="button" onClick={goPrev} aria-label="Previous track">⏮</button>
                                <button
                                    type="button"
                                    className="play-pause"
                                    onClick={() => setIsPlaying((p) => !p)}
                                    aria-label={isPlaying ? 'Pause' : 'Play'}
                                >
                                    {isPlaying ? '❚❚' : '▶'}
                                </button>
                                <button type="button" onClick={goNext} aria-label="Next track">⏭</button>
                            </div>

                            <div className={`equalizer ${isPlaying ? 'animate' : ''}`}>
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <span key={i} />
                                ))}
                            </div>

                            <ul className="track-list">
                                {tracks.map((t, i) => (
                                    <li
                                        key={t.title}
                                        className={i === trackIndex ? 'active' : ''}
                                        onClick={() => selectTrack(i)}
                                    >
                                        <span
                                            className="thumb"
                                            style={{ background: `linear-gradient(135deg, ${t.colors[0]}, ${t.colors[1]})` }}
                                        />
                                        <span className="meta">
                                            <span className="t-title">{t.title}</span>
                                            <span className="t-artist">{t.artist}</span>
                                        </span>
                                        {liked[i] && <span className="mini-heart">♥</span>}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MobileApp;
