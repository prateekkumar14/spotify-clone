import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './App.css';
import MusicPlayer from './components/MusicPlayer';
import SongList from './components/SongList';
import UploadForm from './components/UploadForm';
import { FaSpotify } from 'react-icons/fa';

function App() {
    const [songs, setSongs] = useState([]);
    const [currentSong, setCurrentSong] = useState(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [loading, setLoading] = useState(true);
    const audioRef = useRef(null);

    useEffect(() => {
        fetchSongs();
    }, []);

    const fetchSongs = async() => {
        try {
            const response = await axios.get('/api/songs');
            setSongs(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching songs:', error);
            setLoading(false);
        }
    };

    const handleUploadSuccess = () => {
        fetchSongs(); // Refresh song list after upload
    };

    const playSong = (song) => {
        if (currentSong && currentSong.id === song.id) {
            // If same song, toggle play/pause
            if (isPlaying) {
                audioRef.current.pause();
                setIsPlaying(false);
            } else {
                audioRef.current.play();
                setIsPlaying(true);
            }
        } else {
            // If different song, play new song
            setCurrentSong(song);
            setIsPlaying(true);
            setTimeout(() => {
                if (audioRef.current) {
                    audioRef.current.play();
                }
            }, 100);
        }
    };

    const pauseSong = () => {
        audioRef.current.pause();
        setIsPlaying(false);
    };

    const deleteSong = async(songId) => {
        try {
            await axios.delete(`/api/songs/${songId}`);
            setSongs(songs.filter(song => song.id !== songId));
            if (currentSong && currentSong.id === songId) {
                setCurrentSong(null);
                setIsPlaying(false);
            }
        } catch (error) {
            console.error('Error deleting song:', error);
        }
    };

    const formatTime = (time) => {
        if (isNaN(time)) return '0:00';
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    return ( <
        div className = "App" >
        <
        div className = "sidebar" >
        <
        div className = "logo" >
        <
        FaSpotify className = "logo-icon" / >
        <
        h1 > Spotify Clone < /h1> <
        /div>

        <
        div className = "upload-section" >
        <
        UploadForm onUploadSuccess = { handleUploadSuccess }
        /> <
        /div>

        <
        div className = "nav-menu" >
        <
        div className = "nav-item active" >
        <
        span > 🏠 < /span> Home <
        /div> <
        div className = "nav-item" >
        <
        span > 🔍 < /span> Search <
        /div> <
        div className = "nav-item" >
        <
        span > 📚 < /span> Your Library <
        /div> <
        /div> <
        /div>

        <
        div className = "main-content" >
        <
        div className = "content-header" >
        <
        h2 > Your Music Library < /h2> <
        p > { songs.length }
        songs uploaded < /p> <
        /div>

        {
            loading ? ( <
                div className = "loading" > Loading your music... < /div>
            ) : ( <
                SongList songs = { songs }
                currentSong = { currentSong }
                isPlaying = { isPlaying }
                onPlay = { playSong }
                onDelete = { deleteSong }
                formatTime = { formatTime }
                />
            )
        } <
        /div>

        {
            currentSong && ( <
                MusicPlayer song = { currentSong }
                isPlaying = { isPlaying }
                onPlay = {
                    () => playSong(currentSong) }
                onPause = { pauseSong }
                audioRef = { audioRef }
                formatTime = { formatTime }
                />
            )
        }

        <
        audio ref = { audioRef }
        src = { currentSong ? `/api/stream/${currentSong.id}` : '' }
        onEnded = {
            () => setIsPlaying(false) }
        onError = {
            (e) => console.error('Audio error:', e) }
        /> <
        /div>
    );
}

export default App;