import React, { useState, useCallback, useRef } from 'react';
import { AudioRecorder } from './AudioRecorder';
import { UploadIcon, TrashIcon } from './icons';

interface ReferenceInputProps {
  onFileChange: (file: File | null) => void;
  onTranscriptChange: (transcript: string) => void;
}

export const ReferenceInput: React.FC<ReferenceInputProps> = ({ onFileChange, onTranscriptChange }) => {
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = useCallback((file: File) => {
    if (file && file.type === 'audio/wav') {
      const url = URL.createObjectURL(file);
      setAudioUrl(url);
      setFileName(file.name);
      onFileChange(file);
    } else {
      alert('Please select a valid .wav audio file.');
    }
  }, [onFileChange]);

  const handleFileDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    if (event.dataTransfer.files && event.dataTransfer.files[0]) {
      handleFileSelect(event.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      handleFileSelect(event.target.files[0]);
    }
  };

  const handleRecordingComplete = (blob: Blob) => {
    const file = new File([blob], 'voice-sample.wav', { type: 'audio/wav' });
    handleFileSelect(file);
  };

  const clearAudio = () => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
    setAudioUrl(null);
    setFileName('');
    onFileChange(null);
    if(fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 hover:border-primary-500/30 transition-all duration-500 group">
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-pink-500 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
            <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-pink-600 flex items-center justify-center text-white shadow-xl">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white drop-shadow-lg">
              Upload Voice Sample
            </h2>
            <p className="text-base text-gray-300 mt-1.5 font-medium">Provide a 3-15 second audio clip</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Audio Upload/Record Section */}
          <div className="space-y-5">
            {!audioUrl ? (
              <>
                {/* Upload Area */}
                <label
                  htmlFor="audio-upload"
                  className={`relative block w-full h-48 border-2 border-dashed rounded-3xl text-center cursor-pointer transition-all duration-300 group/upload overflow-hidden ${
                    isDragging
                      ? 'border-primary-500 bg-primary-500/10 scale-105'
                      : 'border-white/20 hover:border-primary-500/50 hover:bg-white/5'
                  }`}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleFileDrop}
                >
                  {/* Animated background gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 via-pink-500/0 to-purple-500/0 group-hover/upload:from-primary-500/10 group-hover/upload:via-pink-500/10 group-hover/upload:to-purple-500/10 transition-all duration-500"></div>

                  <div className="relative flex flex-col items-center justify-center h-full p-6">
                    <div className={`mb-4 transition-all duration-300 ${isDragging ? 'scale-125' : 'group-hover/upload:scale-110'}`}>
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-pink-500 rounded-2xl blur-lg opacity-30"></div>
                        <div className="relative p-4 bg-gradient-to-br from-primary-600/20 to-pink-600/20 rounded-2xl border border-primary-500/30 backdrop-blur-sm">
                          <UploadIcon className="h-12 w-12 text-primary-300" />
                        </div>
                      </div>
                    </div>
                    <span className="text-gray-300 group-hover/upload:text-primary-300 font-semibold text-lg transition-colors">
                      {isDragging ? 'Drop your file here' : 'Upload Audio File'}
                    </span>
                    <span className="text-gray-500 text-sm mt-2">
                      Drag & drop or click • .wav format • 3-15 seconds
                    </span>
                  </div>
                  <input
                    id="audio-upload"
                    ref={fileInputRef}
                    type="file"
                    accept=".wav,audio/wav"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>

                {/* Divider */}
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-[#0a0118] text-gray-500 font-medium">or record live</span>
                  </div>
                </div>

                {/* Audio Recorder */}
                <AudioRecorder onRecordingComplete={handleRecordingComplete} />
              </>
            ) : (
              /* Audio Preview */
              <div className="bg-black/30 p-6 rounded-3xl border border-white/10 animate-scale-in backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-600/30 to-pink-600/30 flex items-center justify-center border border-primary-500/30">
                    <svg className="w-6 h-6 text-primary-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z" />
                    </svg>
                  </div>
                  <p className="text-gray-200 truncate flex-1 font-semibold">{fileName}</p>
                </div>
                <audio controls src={audioUrl} className="w-full mb-5 rounded-xl"></audio>
                <button
                  onClick={clearAudio}
                  className="flex items-center justify-center gap-2 w-full py-3 text-sm font-semibold text-accent-400 hover:text-accent-300 hover:bg-accent-500/10 rounded-2xl transition-all border border-accent-500/20 hover:border-accent-500/40 group"
                >
                  <TrashIcon className="h-4 w-4 group-hover:scale-110 transition-transform" />
                  Remove Audio
                </button>
              </div>
            )}
          </div>

          {/* Transcript Section */}
          <div className="flex flex-col h-full">
            <label className="text-base font-bold text-gray-200 mb-4 flex items-center gap-2.5">
              <div className="p-2 bg-gradient-to-br from-primary-600/20 to-pink-600/20 rounded-lg border border-primary-500/30">
                <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              Audio Transcript
            </label>
            <textarea
              onChange={(e) => onTranscriptChange(e.target.value)}
              placeholder="Type the exact words spoken in your audio sample..."
              className="flex-1 min-h-[340px] p-6 bg-black/30 border border-white/10 rounded-2xl focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 transition-all duration-300 resize-none backdrop-blur-sm text-gray-100 placeholder:text-gray-500 font-medium text-base leading-relaxed"
            />
            <div className="mt-4 flex items-start gap-2.5 text-sm text-gray-400 bg-primary-500/5 p-4 rounded-xl border border-primary-500/10">
              <svg className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">Accurate transcription significantly improves voice cloning quality</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
