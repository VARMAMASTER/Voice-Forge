
import React, { useState, useRef, useCallback } from 'react';
import { RecordingStatus } from '../types';
import { MicrophoneIcon, StopIcon } from './icons';

interface AudioRecorderProps {
  onRecordingComplete: (blob: Blob) => void;
}

export const AudioRecorder: React.FC<AudioRecorderProps> = ({ onRecordingComplete }) => {
  const [status, setStatus] = useState<RecordingStatus>(RecordingStatus.Idle);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setStatus(RecordingStatus.Recording);
      audioChunksRef.current = [];
      
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;
      
      recorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };
      
      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        onRecordingComplete(audioBlob);
        setStatus(RecordingStatus.Stopped);
        stream.getTracks().forEach(track => track.stop()); // Release microphone
      };
      
      recorder.start();
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Microphone access was denied. Please allow microphone access in your browser settings.");
      setStatus(RecordingStatus.Idle);
    }
  }, [onRecordingComplete]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && status === RecordingStatus.Recording) {
      mediaRecorderRef.current.stop();
    }
  }, [status]);

  const handleButtonClick = () => {
    if (status === RecordingStatus.Recording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <button
      onClick={handleButtonClick}
      className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-md font-semibold transition-colors ${
        status === RecordingStatus.Recording 
        ? 'bg-red-600 text-white hover:bg-red-500' 
        : 'bg-sky-700 text-sky-100 hover:bg-sky-600'
      }`}
    >
      {status === RecordingStatus.Recording ? (
        <>
          <StopIcon className="h-5 w-5" /> Stop Recording
        </>
      ) : (
        <>
          <MicrophoneIcon className="h-5 w-5" /> Or Record Audio
        </>
      )}
    </button>
  );
};
