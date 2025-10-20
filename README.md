# VoiceForge - Neural Voice Synthesis

![VoiceForge](https://img.shields.io/badge/VoiceForge-Neural%20Voice%20Synthesis-c026d3?style=for-the-badge)
![GPU Accelerated](https://img.shields.io/badge/GPU-Accelerated-00d4aa?style=for-the-badge)
![100% Local](https://img.shields.io/badge/100%25-Private-ff4757?style=for-the-badge)

**Transform any voice with cutting-edge AI technology.** Clone voices instantly with GPU-accelerated neural TTS, running 100% locally on your device.

---

## ✨ Features

- ⚡ **Lightning Fast** - GPU-accelerated inference (5-6x faster than CPU)
- 🔒 **100% Private** - All processing happens locally on your device
- 🎯 **High Quality** - Neural TTS powered by NeuTTS Air model
- 🎨 **Modern UI** - Beautiful interface with smooth animations
- 🚀 **Easy Setup** - Automated installation for Windows, Linux & macOS

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 16+ ([Download](https://nodejs.org/))
- **Python** 3.9-3.12 ([Download](https://python.org/)) - Note: Python 3.13 requires nightly PyTorch builds
- **eSpeak NG** ([Windows](https://github.com/espeak-ng/espeak-ng/releases) | Linux: `sudo apt install espeak-ng`)
- **NVIDIA GPU** (Optional, but recommended for 5x faster performance)
  - CUDA 12.x compatible GPU (GTX 1650+)
  - CUDA Toolkit 12.x ([Download](https://developer.nvidia.com/cuda-downloads))

### Installation

**1. Install Frontend Dependencies:**
```bash
cd frontend
npm install
```

**2. Install Backend Dependencies:**

**For GPU (Recommended):**
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/macOS

# Install PyTorch with CUDA 12.8 support
pip install torch torchvision --index-url https://download.pytorch.org/whl/cu128

# Install other dependencies
pip install -r requirements.txt

# Install llama-cpp-python with CUDA support (Windows PowerShell)
$env:CMAKE_ARGS="-DGGML_CUDA=on -DCMAKE_CUDA_ARCHITECTURES=native"
$env:FORCE_CMAKE="1"
pip install llama-cpp-python --no-cache-dir --force-reinstall
```

**For CPU Only:**
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Linux/macOS

pip install torch torchvision
pip install -r requirements.txt
pip install llama-cpp-python
```

> **Note:** For the latest PyTorch installation commands, visit [pytorch.org/get-started/locally](https://pytorch.org/get-started/locally/)

**3. Download AI Model:**

The model file (503 MB) needs to be placed in `backend/models/`

```bash
cd backend/models
curl -L -O https://huggingface.co/neuphonic/neutts-air-q4-gguf/resolve/main/neutts-air-Q4-0.gguf
```

Or download manually and place in `backend/models/neutts-air-Q4-0.gguf`

---

## 🎮 Running VoiceForge

### Start Backend Server

```bash
cd backend
python server.py
```

**Expected output:**
```
✅ AI Model loaded successfully - Running 100% on GPU!
 * Running on http://127.0.0.1:5000
```

### Start Frontend App

**In a new terminal:**
```bash
cd frontend
npm run dev
```

**Expected output:**
```
➜  Local:   http://localhost:5173/
```

Your browser will automatically open to VoiceForge!

---

## 🎤 How to Use

1. **Upload Voice Sample**
   - Upload a WAV audio file (3-15 seconds)
   - Or record directly with your microphone

2. **Enter Transcript**
   - Type exactly what's spoken in your audio sample
   - Accurate transcription = better quality

3. **Generate Speech**
   - Enter the text you want to synthesize
   - Click "Forge Speech"
   - Wait 3-6 seconds
   - Download your cloned voice!

---

## 📁 Project Structure

```
VoiceForge/
├── backend/              # Python Flask server
│   ├── server.py         # Main API server
│   ├── neuttsair/        # Neural TTS engine
│   └── models/           # AI model files (503 MB)
│
├── frontend/             # React application
│   ├── src/              # Source code
│   │   ├── components/   # UI components
│   │   ├── services/     # API services
│   │   └── utils/        # Utilities
│   └── public/           # Static files
│
├── docs/                 # Documentation
└── scripts/              # Setup scripts
```

---

## 🎯 Technical Specifications

### Backend
- **Framework:** Flask (Python)
- **AI Model:** NeuTTS Air Q4 (503 MB, GGUF format)
- **Inference:** llama.cpp with GPU acceleration
- **Audio Codec:** NeuCodec (neural audio codec)
- **Phonemization:** eSpeak NG
- **Context Length:** 8192 tokens (4x standard)

### Frontend
- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS (custom purple theme)
- **UI:** Modern glassmorphism design with animations

### Performance
- **GPU:** NVIDIA GTX 1650+ (CUDA 12.x)
- **Speed:** 3-6 seconds per generation (GPU) | 15-30 seconds (CPU)
- **Quality:** 24kHz, 16-bit WAV output
- **Max Text:** ~4000 characters (~40-50 seconds audio)

---

## 🔧 Configuration

### GPU Settings

VoiceForge automatically uses your NVIDIA GPU if available. Configuration in `backend/neuttsair/neutts.py`:

```python
# Optimized for performance
n_gpu_layers=-1,      # All layers on GPU
n_batch=512,          # Large batch size
n_ctx=8192,           # 8K context window
flash_attn=True,      # Flash attention
```

### Server Ports

- **Backend:** `http://localhost:5000` (change in `backend/server.py`)
- **Frontend:** `http://localhost:5173` (change in `frontend/vite.config.ts`)

---

## 🛠️ Troubleshooting

### Model Not Loading

**Error:** `Model file not found`

**Solution:**
```bash
cd backend/models
curl -L -O https://huggingface.co/neuphonic/neutts-air-q4-gguf/resolve/main/neutts-air-Q4-0.gguf
```

### eSpeak Not Found (Windows)

**Error:** `espeak not installed on your system`

**Solution:**
1. Download from https://github.com/espeak-ng/espeak-ng/releases
2. Install to `C:\Program Files\eSpeak NG`
3. The code auto-detects it

### Port Already in Use

**Error:** `Address already in use`

**Solution:** Change ports in config files or kill existing processes:
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/macOS
lsof -ti:5000 | xargs kill -9
```

### GPU Not Detected

**Error:** `Torch not compiled with CUDA enabled` or `Running on CPU`

**Solution:**
1. Verify CUDA installation: `nvcc --version`
2. Install correct PyTorch version:
   ```bash
   pip uninstall torch torchvision torchaudio -y
   pip install torch torchvision --index-url https://download.pytorch.org/whl/cu128
   ```
3. Verify PyTorch CUDA support:
   ```bash
   python -c "import torch; print('CUDA available:', torch.cuda.is_available())"
   ```
4. Reinstall llama-cpp-python with CUDA:
   ```bash
   # Windows PowerShell
   $env:CMAKE_ARGS="-DGGML_CUDA=on -DCMAKE_CUDA_ARCHITECTURES=native"
   $env:FORCE_CMAKE="1"
   pip install llama-cpp-python --no-cache-dir --force-reinstall
   ```
5. Check GPU: `nvidia-smi`

> **Note:** Visit [pytorch.org/get-started/locally](https://pytorch.org/get-started/locally/) for the latest installation commands matching your CUDA version.

---

## 📊 Performance Optimization

Already implemented:
- ✅ All model layers on GPU
- ✅ Batch size: 512 tokens
- ✅ Flash Attention enabled
- ✅ Memory-mapped model loading
- ✅ GPU matrix multiplication
- ✅ 8K token context window

**Expected performance:**
- Short text (50 chars): 2-3 seconds
- Medium text (200 chars): 4-6 seconds
- Long text (1000 chars): 10-15 seconds

---

## 🌟 Credits

VoiceForge is built on excellent open-source projects:

- **[NeuTTS Air](https://github.com/neuphonic/neutts-air)** - Neural TTS engine by Neuphonic
- **[llama.cpp](https://github.com/ggerganov/llama.cpp)** - Fast LLM inference
- **[eSpeak NG](https://github.com/espeak-ng/espeak-ng)** - Text-to-phoneme conversion
- **[React](https://react.dev/)** - UI framework
- **[Tailwind CSS](https://tailwindcss.com/)** - Styling framework

---

## 📜 License

MIT License - see [LICENSE](LICENSE) file for details.

This project is for educational and research purposes. Please respect the licenses of the underlying models and libraries.

---

## 🔗 Links

- **Documentation:** [docs/README.md](docs/README.md)
- **Architecture:** [docs/ARCHITECTURE_FLOWCHART.md](docs/ARCHITECTURE_FLOWCHART.md)
- **NeuTTS Air Model:** [Hugging Face](https://huggingface.co/neuphonic/neutts-air-q4-gguf)

---

## 💡 Tips

- **Use clean audio samples** (no background noise) for best results
- **Accurate transcripts** significantly improve voice quality
- **Keep samples 3-15 seconds** - too short or long reduces quality
- **GPU acceleration** provides 5-6x speedup over CPU
- **Close other GPU apps** for maximum performance

---

**Made with ❤️ using cutting-edge neural voice synthesis technology**

---

## 🎯 System Requirements

### Minimum
- CPU: 4+ cores
- RAM: 8 GB
- Storage: 2 GB free space
- OS: Windows 10, Linux (Ubuntu 20.04+), macOS 11+

### Recommended
- CPU: 8+ cores
- RAM: 16 GB
- GPU: NVIDIA GTX 1650+ (4GB VRAM)
- Storage: 5 GB free space (SSD recommended)
- OS: Windows 11, Linux (Ubuntu 22.04+), macOS 12+

---

**VoiceForge - Clone any voice. Locally. Privately. Instantly.** 🎤✨
