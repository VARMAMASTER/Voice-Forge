import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center animate-fade-in">
      {/* Logo with animated glow effect */}
      <div className="mb-8 flex justify-center">
        <div className="relative group">
          {/* Animated glow layers */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500 via-pink-500 to-purple-500 rounded-[2rem] blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 animate-pulse-glow"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-primary-500 to-pink-500 rounded-[2rem] blur-xl opacity-30 animate-pulse-glow" style={{ animationDelay: '1s' }}></div>

          {/* Logo container */}
          <div className="relative w-24 h-24 rounded-[2rem] bg-gradient-to-br from-primary-600 via-pink-600 to-purple-700 flex items-center justify-center shadow-2xl shadow-primary-500/50 border border-primary-400/30 group-hover:scale-110 transition-transform duration-300">
            {/* Waveform icon */}
            <svg className="w-12 h-12 text-white animate-float" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Main Title */}
      <div className="mb-6">
        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-3 relative inline-block">
          {/* Main text with high visibility */}
          <span className="relative">
            <span className="text-white drop-shadow-2xl">
              VoiceForge
            </span>
            {/* Gradient overlay for color effect */}
            <span className="absolute inset-0 bg-gradient-to-r from-primary-300 via-pink-300 to-purple-300 bg-clip-text text-transparent opacity-70 animate-gradient-shift bg-200">
              VoiceForge
            </span>
          </span>
          {/* Strong glow under text */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500 via-pink-500 to-purple-500 blur-3xl opacity-30 -z-10"></div>
        </h1>

        {/* Subtitle with better contrast */}
        <p className="text-xl sm:text-2xl font-bold text-gray-200 mb-3 drop-shadow-lg">
          Neural Voice Synthesis
        </p>
      </div>

      {/* Description */}
      <p className="text-base sm:text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed mb-8 px-4">
        Transform any voice with cutting-edge AI technology. Upload a short audio sample and generate
        natural-sounding speech in seconds — all running locally on your device with GPU acceleration.
      </p>

      {/* Feature Pills */}
      <div className="flex flex-wrap justify-center gap-3 mb-6">
        <div className="group relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-pink-500 rounded-full blur opacity-50 group-hover:opacity-75 transition-opacity"></div>
          <div className="relative px-5 py-2.5 bg-gradient-to-r from-primary-600/20 to-pink-600/20 border border-primary-500/30 rounded-full backdrop-blur-sm">
            <span className="flex items-center gap-2 text-sm font-semibold text-primary-300">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
              </svg>
              Lightning Fast
            </span>
          </div>
        </div>

        <div className="group relative">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full blur opacity-50 group-hover:opacity-75 transition-opacity"></div>
          <div className="relative px-5 py-2.5 bg-gradient-to-r from-pink-600/20 to-purple-600/20 border border-pink-500/30 rounded-full backdrop-blur-sm">
            <span className="flex items-center gap-2 text-sm font-semibold text-pink-300">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              100% Private
            </span>
          </div>
        </div>

        <div className="group relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-primary-500 rounded-full blur opacity-50 group-hover:opacity-75 transition-opacity"></div>
          <div className="relative px-5 py-2.5 bg-gradient-to-r from-purple-600/20 to-primary-600/20 border border-purple-500/30 rounded-full backdrop-blur-sm">
            <span className="flex items-center gap-2 text-sm font-semibold text-purple-300">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13 7H7v6h6V7z" />
                <path fillRule="evenodd" d="M7 2a1 1 0 012 0v1h2V2a1 1 0 112 0v1h2a2 2 0 012 2v2h1a1 1 0 110 2h-1v2h1a1 1 0 110 2h-1v2a2 2 0 01-2 2h-2v1a1 1 0 11-2 0v-1H9v1a1 1 0 11-2 0v-1H5a2 2 0 01-2-2v-2H2a1 1 0 110-2h1V9H2a1 1 0 010-2h1V5a2 2 0 012-2h2V2zM5 5h10v10H5V5z" clipRule="evenodd" />
              </svg>
              GPU Powered
            </span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-md mx-auto mt-10 mb-8">
        <div className="h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent"></div>
      </div>
    </header>
  );
};
