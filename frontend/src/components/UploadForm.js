import React, { useState } from 'react';
import axios from 'axios';
import { FaUpload, FaMusic } from 'react-icons/fa';

const UploadForm = ({ onUploadSuccess }) => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [dragOver, setDragOver] = useState(false);

    const handleFileSelect = (selectedFile) => {
        if (selectedFile && selectedFile.type.startsWith('audio/')) {
            setFile(selectedFile);
        } else {
            alert('Please select a valid audio file');
        }
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        handleFileSelect(selectedFile);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setDragOver(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setDragOver(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);

        const droppedFile = e.dataTransfer.files[0];
        handleFileSelect(droppedFile);
    };

    const handleUpload = async() => {
        if (!file) {
            alert('Please select a file first');
            return;
        }

        setUploading(true);
        const formData = new FormData();
        formData.append('song', file);

        try {
            const response = await axios.post('/api/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            console.log('Upload successful:', response.data);
            setFile(null);
            onUploadSuccess();

            // Reset file input
            const fileInput = document.getElementById('file-input');
            if (fileInput) {
                fileInput.value = '';
            }
        } catch (error) {
            console.error('Upload failed:', error);
            alert('Upload failed. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    return ( <
        div className = "upload-form" >
        <
        h3 > Upload Music < /h3>

        <
        div className = { `upload-area ${dragOver ? 'drag-over' : ''} ${file ? 'has-file' : ''}` }
        onDragOver = { handleDragOver }
        onDragLeave = { handleDragLeave }
        onDrop = { handleDrop }
        onClick = {
            () => document.getElementById('file-input').click() } >
        <
        input id = "file-input"
        type = "file"
        accept = "audio/*"
        onChange = { handleFileChange }
        style = {
            { display: 'none' } }
        />

        <
        div className = "upload-content" > {
            file ? ( <
                >
                <
                FaMusic className = "upload-icon" / >
                <
                p className = "file-name" > { file.name } < /p> <
                p className = "file-size" > {
                    (file.size / 1024 / 1024).toFixed(2) }
                MB < /p> <
                />
            ) : ( <
                >
                <
                FaUpload className = "upload-icon" / >
                <
                p > Drag & drop your music here < /p> <
                p className = "upload-hint" > or click to browse < /p> <
                p className = "supported-formats" > Supports MP3, WAV, M4A, etc. < /p> <
                />
            )
        } <
        /div> <
        /div>

        {
            file && ( <
                button className = "upload-button"
                onClick = { handleUpload }
                disabled = { uploading } >
                { uploading ? 'Uploading...' : 'Upload Song' } <
                /button>
            )
        } <
        /div>
    );
};

export default UploadForm;