# VoiceForge - Text-to-Speech Architecture Flowchart

## 🎯 Complete Processing Pipeline: Input Text → Audio Output

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                            USER INPUTS (Frontend)                                │
└─────────────────────────────────────────────────────────────────────────────────┘
                                      │
                    ┌─────────────────┼─────────────────┐
                    │                 │                 │
                    ▼                 ▼                 ▼
        ┌───────────────────┐ ┌──────────────┐ ┌─────────────────┐
        │  Reference Audio  │ │  Transcript  │ │  Target Text    │
        │   (WAV file)      │ │  (of audio)  │ │  (to generate)  │
        │   3-15 seconds    │ │              │ │                 │
        └───────────────────┘ └──────────────┘ └─────────────────┘
                    │                 │                 │
                    └─────────────────┼─────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React + TypeScript)                            │
│                              App.tsx / Services                                  │
└─────────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      │ HTTP POST /predict
                                      │ JSON: { text, reference_audio, ref_text }
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           BACKEND SERVER (Flask)                                 │
│                              server.py:predict()                                 │
└─────────────────────────────────────────────────────────────────────────────────┘
                                      │
                    ┌─────────────────┼─────────────────┐
                    │                                   │
                    ▼                                   ▼
        ┌───────────────────────┐         ┌────────────────────────┐
        │  Decode Base64 Audio  │         │  Validate Input Data   │
        │  Save to Temp File    │         │  Check Parameters      │
        └───────────────────────┘         └────────────────────────┘
                    │                                   │
                    └─────────────┬─────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                         NEURAL TTS ENGINE (NeuTTS Air)                           │
│                            neuttsair/neutts.py                                   │
└─────────────────────────────────────────────────────────────────────────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │                           │
                    ▼                           ▼
    ┌───────────────────────────┐   ┌──────────────────────────┐
    │  STEP 1: AUDIO ENCODING   │   │  STEP 2: TEXT PROCESSING │
    │  encode_reference()       │   │  _to_phones()            │
    └───────────────────────────┘   └──────────────────────────┘
                    │                           │
                    ▼                           ▼
    ┌───────────────────────────┐   ┌──────────────────────────┐
    │  Load Reference Audio     │   │  eSpeak NG Phonemizer    │
    │  Resample to 24kHz        │   │  Text → Phonemes         │
    │  (librosa)                │   │                          │
    └───────────────────────────┘   │  "Hello" → "həˈloʊ"     │
                    │                │                          │
                    ▼                └──────────────────────────┘
    ┌───────────────────────────┐               │
    │  NeuCodec Audio Encoder   │               │
    │  (Running on CUDA GPU)    │               │
    │  Audio → Speech Codes     │               │
    └───────────────────────────┘               │
                    │                           │
                    ▼                           ▼
    ┌───────────────────────────┐   ┌──────────────────────────┐
    │  Extract Audio Features   │   │  Reference Text:         │
    │  Convert to Token IDs     │   │  "həˈloʊ wɜːrld"        │
    │  [1024 speech codes]      │   │                          │
    └───────────────────────────┘   │  Target Text:            │
                    │                │  "ˈwɛlkəm tuː           │
                    │                │   ˈvɔɪsfɔːrdʒ"          │
                    │                └──────────────────────────┘
                    │                           │
                    └─────────────┬─────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                   STEP 3: PROMPT CONSTRUCTION                                    │
│                   Build Model Input Prompt                                       │
└─────────────────────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
        ┌─────────────────────────────────────────────────────────┐
        │  Formatted Prompt Template:                             │
        │                                                          │
        │  user: Convert the text to speech:                      │
        │  <|TEXT_PROMPT_START|>                                  │
        │    [reference_phonemes] [target_phonemes]               │
        │  <|TEXT_PROMPT_END|>                                    │
        │                                                          │
        │  assistant:<|SPEECH_GENERATION_START|>                  │
        │    <|speech_0|><|speech_1|>...<|speech_1023|>          │
        │    [model continues generation here...]                 │
        └─────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                STEP 4: NEURAL LANGUAGE MODEL INFERENCE                           │
│                    (llama.cpp - GGUF Quantized Model)                            │
│                         Running on GPU (CUDA)                                    │
└─────────────────────────────────────────────────────────────────────────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │                           │
                    ▼                           ▼
    ┌───────────────────────────┐   ┌──────────────────────────┐
    │  Load Model to GPU        │   │  Configuration:          │
    │  neutts-air-Q4-0.gguf     │   │  • Context: 8192 tokens  │
    │  (503 MB)                 │   │  • Batch: 512            │
    └───────────────────────────┘   │  • GPU Layers: All (-1)  │
                    │                │  • Flash Attention: On   │
                    │                │  • Temperature: 1.0      │
                    │                │  • Top-k: 50             │
                    │                │  • Top-p: 0.95           │
                    │                └──────────────────────────┘
                    │                           │
                    └─────────────┬─────────────┘
                                  │
                                  ▼
    ┌───────────────────────────────────────────────────────────┐
    │  Transformer Model Processing:                            │
    │  1. Tokenize input prompt                                 │
    │  2. Generate speech tokens autoregressively               │
    │  3. Predict next token based on:                          │
    │     - Reference audio codes (voice style)                 │
    │     - Phoneme sequence (what to say)                      │
    │     - Previous generated tokens (context)                 │
    │  4. Stop at <|SPEECH_GENERATION_END|> token              │
    └───────────────────────────────────────────────────────────┘
                                  │
                                  ▼
        ┌─────────────────────────────────────────────────────────┐
        │  Generated Output:                                      │
        │  <|speech_1024|><|speech_1025|>...<|speech_3456|>      │
        │  [2432 new speech tokens generated]                    │
        └─────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                   STEP 5: SPEECH TOKEN EXTRACTION                                │
│                        Parse Model Output                                        │
└─────────────────────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
    ┌───────────────────────────────────────────────────────────┐
    │  Extract Speech Token IDs using Regex:                    │
    │  Pattern: r"<\|speech_(\d+)\|>"                          │
    │  Result: [1024, 1025, 1026, ..., 3456]                   │
    │  Total: 2432 speech codes                                │
    └───────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                   STEP 6: AUDIO DECODING (NeuCodec)                              │
│                      codec.decode() - Running on CUDA                            │
└─────────────────────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
    ┌───────────────────────────────────────────────────────────┐
    │  Neural Audio Codec Decoder:                              │
    │  1. Convert speech codes → latent vectors                 │
    │  2. Decode vectors → waveform (24kHz audio)               │
    │  3. Apply hop_length stride (480 samples)                 │
    │  4. Generate continuous audio signal                      │
    └───────────────────────────────────────────────────────────┘
                                  │
                                  ▼
        ┌─────────────────────────────────────────────────────────┐
        │  Raw Audio Output:                                      │
        │  • NumPy array: shape (96000,)                         │
        │  • Sample rate: 24,000 Hz                              │
        │  • Duration: 4.0 seconds                               │
        │  • Bit depth: 32-bit float                             │
        └─────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                      STEP 7: AUDIO POST-PROCESSING                               │
│                            server.py                                             │
└─────────────────────────────────────────────────────────────────────────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │                           │
                    ▼                           ▼
    ┌───────────────────────────┐   ┌──────────────────────────┐
    │  Write to WAV Buffer      │   │  Encode to Base64        │
    │  (soundfile library)      │   │  For HTTP transmission   │
    │  24kHz, PCM_24           │   │                          │
    └───────────────────────────┘   └──────────────────────────┘
                    │                           │
                    └─────────────┬─────────────┘
                                  │
                                  ▼
        ┌─────────────────────────────────────────────────────────┐
        │  JSON Response:                                         │
        │  {                                                      │
        │    "data": [{                                          │
        │      "name": "output.wav",                            │
        │      "data": "data:audio/wav;base64,UklGRi4..."      │
        │    }]                                                  │
        │  }                                                     │
        └─────────────────────────────────────────────────────────┘
                                  │
                                  │ HTTP Response
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           FRONTEND (React)                                       │
│                     GeneratedOutput.tsx Component                                │
└─────────────────────────────────────────────────────────────────────────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │                           │
                    ▼                           ▼
    ┌───────────────────────────┐   ┌──────────────────────────┐
    │  Decode Base64 → Blob     │   │  Create Audio URL        │
    │  Create Object URL        │   │  URL.createObjectURL()   │
    └───────────────────────────┘   └──────────────────────────┘
                    │                           │
                    └─────────────┬─────────────┘
                                  │
                                  ▼
        ┌─────────────────────────────────────────────────────────┐
        │  Display Audio Player & Download Button:               │
        │  • HTML5 <audio> element                              │
        │  • Play/Pause controls                                 │
        │  • Download as "voiceforge_output.wav"                │
        └─────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                              USER HEARS AUDIO! 🎵                                │
│                         Voice cloning complete! ✅                               │
└─────────────────────────────────────────────────────────────────────────────────┘
```

---

## 📊 Key Processing Stages Summary

| Stage | Component | Processing Time | GPU/CPU | Output |
|-------|-----------|----------------|---------|--------|
| **1. Audio Encoding** | NeuCodec | ~0.5s | GPU | 1024 speech codes |
| **2. Text Phonemization** | eSpeak NG | ~0.1s | CPU | Phoneme sequence |
| **3. Prompt Construction** | Python | <0.01s | CPU | Model input string |
| **4. Neural Generation** | llama.cpp | ~2-5s | GPU | 2432 speech tokens |
| **5. Token Extraction** | Regex | <0.01s | CPU | Token ID list |
| **6. Audio Decoding** | NeuCodec | ~0.5s | GPU | Raw waveform |
| **7. Post-processing** | soundfile | ~0.1s | CPU | WAV file |

**Total Pipeline Time:** ~3-6 seconds (depending on text length)

---

## 🔧 Technical Details

### Memory Flow:
```
Reference Audio (WAV file, ~1-2MB)
    ↓
Speech Codes (NumPy array, ~4KB)
    ↓
Model Input (String, ~8KB)
    ↓
GPU Inference (VRAM: ~2-3GB)
    ↓
Generated Tokens (List, ~10KB)
    ↓
Output Waveform (NumPy, ~384KB for 4s)
    ↓
WAV File (bytes, ~1MB)
    ↓
Base64 String (~1.3MB)
```

### GPU Utilization:
- **Model Loading:** One-time, ~2-3GB VRAM
- **Audio Encoding:** ~100MB VRAM, 0.5s
- **Neural Generation:** ~2.5GB VRAM, 2-5s (main bottleneck)
- **Audio Decoding:** ~100MB VRAM, 0.5s

### Optimization Points:
- ⚡ **Batch Size (512):** Process tokens in parallel
- ⚡ **Flash Attention:** 2x faster self-attention
- ⚡ **GPU Matrix Ops:** Hardware acceleration
- ⚡ **Memory Mapping:** Faster model loading
- ⚡ **Top-p Sampling:** More efficient token selection

---

## 🎯 Data Format at Each Stage

```python
# Stage 1: User Input
text = "Welcome to VoiceForge"
ref_audio = <WAV binary data>
ref_text = "Hello world"

# Stage 2: After Phonemization
ref_phonemes = "həˈloʊ wɜːrld"
target_phonemes = "ˈwɛlkəm tuː ˈvɔɪsfɔːrdʒ"

# Stage 3: After Audio Encoding
ref_codes = [245, 1203, 456, 789, ..., 2341]  # 1024 integers

# Stage 4: Model Prompt
prompt = "user: Convert the text to speech:<|TEXT_PROMPT_START|>həˈloʊ wɜːrld ˈwɛlkəm tuː ˈvɔɪsfɔːrdʒ<|TEXT_PROMPT_END|>\nassistant:<|SPEECH_GENERATION_START|><|speech_245|><|speech_1203|>..."

# Stage 5: Model Output
output = "<|speech_1024|><|speech_1025|>...<|speech_3456|><|SPEECH_GENERATION_END|>"

# Stage 6: Extracted Tokens
speech_codes = [1024, 1025, 1026, ..., 3456]  # 2432 integers

# Stage 7: Decoded Audio
waveform = np.array([0.023, -0.045, 0.067, ...])  # shape: (96000,)

# Stage 8: Final Output
wav_bytes = b'RIFF\x00\x00...'  # WAV file format
base64_audio = "UklGRi4AAA..."
```

---

## 🚀 Performance Characteristics

### Context Window (8192 tokens):
- **Max Input Text:** ~4000 characters
- **Max Generated Audio:** ~40-50 seconds
- **Typical Usage:** 10-30 seconds per generation

### Throughput:
- **Short Text (50 chars):** ~2-3 seconds
- **Medium Text (200 chars):** ~4-6 seconds
- **Long Text (1000 chars):** ~10-15 seconds

### Quality Factors:
- **Reference Audio Quality:** Critical - clean, 3-15s samples
- **Transcript Accuracy:** Very important - improves voice matching
- **Text Length:** Longer = slightly lower consistency
- **GPU Speed:** NVIDIA GTX 1650 = 5.7x faster than CPU

---

**This flowchart represents the complete VoiceForge pipeline from user input to final audio output!** 🎉
