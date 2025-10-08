import React from 'react';
import { FaPlay, FaPause, FaTrash, FaMusic } from 'react-icons/fa';

const SongList = ({ songs, currentSong, isPlaying, onPlay, onDelete, formatTime }) => {
    if (songs.length === 0) {
        return ( <
            div className = "empty-state" >
            <
            FaMusic className = "empty-icon" / >
            <
            h3 > No songs uploaded yet < /h3> <
            p > Upload your first song to get started! < /p> <
            /div>
        );
    }

    return ( <
        div className = "song-list" >
        <
        div className = "song-list-header" >
        <
        div className = "col-play" > # < /div> <
        div className = "col-title" > TITLE < /div> <
        div className = "col-artist" > ARTIST < /div> <
        div className = "col-album" > ALBUM < /div> <
        div className = "col-duration" > ⏱ < /div> <
        div className = "col-actions" > ACTIONS < /div> <
        /div>

        {
            songs.map((song, index) => ( <
                div key = { song.id }
                className = { `song-row ${currentSong && currentSong.id === song.id ? 'playing' : ''}` } >
                <
                div className = "col-play" >
                <
                button className = "play-button"
                onClick = {
                    () => onPlay(song) } >
                {
                    currentSong && currentSong.id === song.id && isPlaying ?
                    <
                    FaPause / > : < FaPlay / >
                } <
                /button> <
                /div>

                <
                div className = "col-title" >
                <
                div className = "song-title-info" >
                <
                span className = "song-name" > { song.title } < /span> <
                /div> <
                /div>

                <
                div className = "col-artist" > { song.artist } < /div> <
                div className = "col-album" > { song.album } < /div> <
                div className = "col-duration" > { formatTime(song.duration) } < /div>

                <
                div className = "col-actions" >
                <
                button className = "delete-button"
                onClick = {
                    () => onDelete(song.id) }
                title = "Delete song" >
                <
                FaTrash / >
                <
                /button> <
                /div> <
                /div>
            ))
        } <
        /div>
    );
};

export default SongList;