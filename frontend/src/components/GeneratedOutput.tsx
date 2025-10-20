
import React from 'react';
import { SpinnerIcon, DownloadIcon } from './icons';

interface GeneratedOutputProps {
  isLoading: boolean;
  audioUrl: string | null;
}

export const GeneratedOutput: React.FC<GeneratedOutputProps> = ({ isLoading, audioUrl }) => {
  if (isLoading) {
    return (
      <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 p-8 flex flex-col items-center justify-center min-h-[200px] animate-pulse-glow">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-pink-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
          <SpinnerIcon className="relative h-12 w-12 text-primary-400" />
        </div>
        <p className="mt-6 text-gray-300 text-lg font-medium">Forging your voice...</p>
        <p className="mt-2 text-gray-500 text-sm">Neural synthesis in progress</p>
      </div>
    );
  }

  if (!audioUrl) {
    return null;
  }

  return (
    <div className="group bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 hover:border-primary-500/30 transition-all duration-500">
      <div className="p-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-pink-500 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
            <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-pink-600 flex items-center justify-center text-white shadow-xl">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
              </svg>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-primary-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
              Generated Speech
            </h2>
            <p className="text-sm text-gray-400 mt-1">Your forged voice is ready</p>
          </div>
        </div>

        <div className="bg-black/30 backdrop-blur-sm p-6 rounded-2xl border border-white/10 space-y-5">
          {/* Custom audio player styling */}
          <div className="relative">
            <audio
              controls
              src={audioUrl}
              className="w-full h-12 rounded-xl"
              style={{
                filter: 'hue-rotate(270deg) saturate(1.5)',
              }}
            >
              Your browser does not support the audio element.
            </audio>
          </div>

          {/* Download button */}
          <a
            href={audioUrl}
            download="voiceforge_output.wav"
            className="group/btn relative inline-flex items-center justify-center gap-3 w-full px-6 py-4 bg-gradient-to-r from-primary-600 to-pink-600 text-white font-bold rounded-2xl hover:shadow-2xl hover:shadow-primary-500/50 border border-primary-400/30 transform hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
          >
            {/* Animated gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-pink-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>

            <DownloadIcon className="relative h-5 w-5" />
            <span className="relative">Download Audio</span>
          </a>
        </div>
      </div>
    </div>
  );
};
