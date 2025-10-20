import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ReferenceInput } from './components/ReferenceInput';
import { GeneratedOutput } from './components/GeneratedOutput';
import { generateSpeech } from './services/huggingFaceService';
import { fileToBase64 } from './utils/fileUtils';
import { XCircleIcon } from './components/icons';

export default function App(): React.ReactElement {
  const [referenceAudioFile, setReferenceAudioFile] = useState<File | null>(null);
  const [referenceTranscript, setReferenceTranscript] = useState<string>('');
  const [inputText, setInputText] = useState<string>('');
  const [outputAudioUrl, setOutputAudioUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateSpeech = useCallback(async () => {
    if (!referenceAudioFile || !referenceTranscript || !inputText) {
      setError('Please provide all required inputs: reference audio, transcript, and target text.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setOutputAudioUrl(null);

    try {
      const base64Audio = await fileToBase64(referenceAudioFile);
      const audioData = {
        name: referenceAudioFile.name,
        data: base64Audio,
      };
      const resultAudioUrl = await generateSpeech(inputText, audioData, referenceTranscript);
      setOutputAudioUrl(resultAudioUrl);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Failed to generate speech. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [referenceAudioFile, referenceTranscript, inputText]);

  const isGenerateDisabled = !referenceAudioFile || !referenceTranscript || !inputText || isLoading;

  return (
    <div className="min-h-screen bg-[#0a0118] font-sans relative overflow-hidden">
      {/* Animated background with purple gradient mesh */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Large gradient orbs */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary-600/20 rounded-full blur-[120px] animate-pulse-glow"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-pink-600/15 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[80px] animate-pulse-glow" style={{ animationDelay: '2s' }}></div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80008008_1px,transparent_1px),linear-gradient(to_bottom,#80008008_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-7xl">
        <Header />

        <main className="mt-16 space-y-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {/* Error Alert */}
          {error && (
            <div className="bg-accent-500/10 backdrop-blur-xl border border-accent-500/30 text-accent-200 px-6 py-4 rounded-2xl relative flex items-center gap-4 animate-slide-in shadow-lg shadow-accent-500/10">
              <XCircleIcon className="h-6 w-6 text-accent-400 flex-shrink-0" />
              <span className="flex-1">{error}</span>
              <button
                onClick={() => setError(null)}
                className="text-accent-300 hover:text-accent-100 transition-colors p-2 hover:bg-accent-500/20 rounded-lg"
                aria-label="Dismiss error"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}

          {/* Reference Input Section */}
          <div className="animate-slide-in-left" style={{ animationDelay: '0.3s' }}>
            <ReferenceInput
              onFileChange={setReferenceAudioFile}
              onTranscriptChange={setReferenceTranscript}
            />
          </div>

          {/* Text Input Section */}
          <div className="animate-slide-in-right" style={{ animationDelay: '0.4s' }}>
            <div className="bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/10 hover:border-primary-500/30 transition-all duration-500 group">
              <div className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-pink-500 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                    <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-pink-600 flex items-center justify-center text-white shadow-xl">
                      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-white drop-shadow-lg">
                      Generate New Speech
                    </h2>
                    <p className="text-base text-gray-300 mt-1.5 font-medium">Enter the text you want to synthesize</p>
                  </div>
                </div>
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type or paste any text here and it will be spoken in the cloned voice..."
                  className="w-full h-44 p-5 bg-black/30 border border-white/10 rounded-2xl focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 transition-all duration-300 resize-none backdrop-blur-sm text-gray-100 placeholder:text-gray-500 font-medium"
                  rows={6}
                />
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <div className="flex justify-center pt-6 animate-scale-in" style={{ animationDelay: '0.5s' }}>
            <button
              onClick={handleGenerateSpeech}
              disabled={isGenerateDisabled}
              className={`group relative px-12 py-5 text-lg font-bold rounded-2xl transition-all duration-300 ease-out overflow-hidden ${
                isGenerateDisabled
                  ? 'bg-gray-800/50 text-gray-500 cursor-not-allowed border border-gray-700/30'
                  : 'bg-gradient-to-r from-primary-600 via-pink-600 to-purple-600 text-white hover:shadow-2xl hover:shadow-primary-500/50 border border-primary-400/30 transform hover:scale-105 active:scale-95'
              }`}
            >
              {/* Animated gradient overlay */}
              {!isGenerateDisabled && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500 via-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-gradient-shift bg-200"></div>
                </>
              )}
              <span className="relative flex items-center justify-center gap-3">
                {isLoading && (
                  <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                )}
                {isLoading ? (
                  <span>Forging Voice...</span>
                ) : (
                  <>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>Forge Speech</span>
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Generated Output */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <GeneratedOutput isLoading={isLoading} audioUrl={outputAudioUrl} />
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-20 text-center text-gray-500 text-sm pb-8 animate-fade-in" style={{ animationDelay: '0.7s' }}>
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-primary-500 animate-pulse"></div>
            <p>Powered by Neural TTS • GPU Accelerated • 100% Local</p>
          </div>
          <p className="text-xs text-gray-600">Advanced AI voice synthesis running on your device</p>
        </footer>
      </div>
    </div>
  );
}
