import React, { useState, useEffect } from 'react';
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';

const MusicPlayer = ({ song, isPlaying, onPlay, onPause, audioRef, formatTime }) => {
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);

    useEffect(() => {
        const audio = audioRef.current;

        const updateTime = () => {
            setCurrentTime(audio.currentTime);
        };

        const updateDuration = () => {
            setDuration(audio.duration);
        };

        if (audio) {
            audio.addEventListener('timeupdate', updateTime);
            audio.addEventListener('loadedmetadata', updateDuration);
            audio.volume = volume;
        }

        return () => {
            if (audio) {
                audio.removeEventListener('timeupdate', updateTime);
                audio.removeEventListener('loadedmetadata', updateDuration);
            }
        };
    }, [audioRef, volume]);

    const handleSeek = (e) => {
        const audio = audioRef.current;
        const clickX = e.nativeEvent.offsetX;
        const width = e.currentTarget.offsetWidth;
        const newTime = (clickX / width) * duration;

        if (audio) {
            audio.currentTime = newTime;
            setCurrentTime(newTime);
        }
    };

    const handleVolumeChange = (e) => {
        const newVolume = parseFloat(e.target.value);
        setVolume(newVolume);
        if (audioRef.current) {
            audioRef.current.volume = newVolume;
        }
        setIsMuted(newVolume === 0);
    };

    const toggleMute = () => {
        if (isMuted) {
            setVolume(0.5);
            setIsMuted(false);
            if (audioRef.current) {
                audioRef.current.volume = 0.5;
            }
        } else {
            setVolume(0);
            setIsMuted(true);
            if (audioRef.current) {
                audioRef.current.volume = 0;
            }
        }
    };

    const progressPercentage = duration ? (currentTime / duration) * 100 : 0;

    return ( <
        div className = "music-player" >
        <
        div className = "player-left" >
        <
        div className = "song-info" >
        <
        div className = "song-details" >
        <
        h4 > { song.title } < /h4> <
        p > { song.artist } < /p> <
        /div> <
        /div> <
        /div>

        <
        div className = "player-center" >
        <
        div className = "player-controls" >
        <
        button className = "play-btn"
        onClick = { isPlaying ? onPause : onPlay } >
        { isPlaying ? < FaPause / > : < FaPlay / > } <
        /button> <
        /div>

        <
        div className = "progress-container" >
        <
        span className = "time" > { formatTime(currentTime) } < /span> <
        div className = "progress-bar"
        onClick = { handleSeek } >
        <
        div className = "progress-fill"
        style = {
            { width: `${progressPercentage}%` } } >
        < /div> <
        /div> <
        span className = "time" > { formatTime(duration) } < /span> <
        /div> <
        /div>

        <
        div className = "player-right" >
        <
        div className = "volume-controls" >
        <
        button onClick = { toggleMute }
        className = "volume-btn" > { isMuted || volume === 0 ? < FaVolumeMute / > : < FaVolumeUp / > } <
        /button> <
        input type = "range"
        min = "0"
        max = "1"
        step = "0.1"
        value = { volume }
        onChange = { handleVolumeChange }
        className = "volume-slider" /
        >
        <
        /div> <
        /div> <
        /div>
    );
};

export default MusicPlayer;