# VoiceForge - Neural Voice Synthesis

![VoiceForge](https://img.shields.io/badge/VoiceForge-Neural%20Voice%20Synthesis-c026d3?style=for-the-badge&logo=waveform&logoColor=white)
![GPU Accelerated](https://img.shields.io/badge/GPU-Accelerated-00d4aa?style=for-the-badge&logo=nvidia&logoColor=white)
![100% Local](https://img.shields.io/badge/100%25-Private-ff4757?style=for-the-badge&logo=lock&logoColor=white)

**Transform any voice with cutting-edge AI technology.** Upload a short audio sample and generate natural-sounding speech in seconds — all running locally on your device with GPU acceleration.

---

## ✨ Features

- **⚡ Lightning Fast** - GPU-accelerated inference with CUDA support
- **🔒 100% Private** - All processing happens locally on your device
- **🎯 High Quality** - Neural TTS powered by NeuTTS Air Q4 model
- **🎨 Modern UI** - Beautiful, animated interface with glassmorphism design
- **🚀 Easy Setup** - One-click installation scripts for all platforms

---

## 🚀 Quick Start (Recommended)

These automated scripts handle the entire setup process, including dependencies and AI model downloads.

### Windows Users

1. **Prerequisites:** Install the following and add them to your system PATH:
   - [Node.js](https://nodejs.org/) (LTS version recommended)
   - [Python 3.9+](https://www.python.org/downloads/) (check "Add Python to PATH" during installation)
   - [eSpeak NG](https://github.com/espeak-ng/espeak-ng/releases) (for phonemization)

2. **Run Setup:**
   - Simply double-click `setup.bat` in the project folder
   - Wait for the installation to complete

### Linux & macOS Users

1. **Prerequisites:** Ensure you have:
   - [Node.js](https://nodejs.org/)
   - [Python 3.9+](https://www.python.org/downloads/)
   - `curl` (usually pre-installed)
   - eSpeak NG: `sudo apt-get install espeak-ng` (Debian/Ubuntu) or `brew install espeak` (macOS)

2. **Run Setup:**
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```

3. **Download Model (if not auto-downloaded):**
   If the setup script doesn't download the model, get it manually:
   ```bash
   curl -L -o neutts-air-Q4-0.gguf https://huggingface.co/neuphonic/neutts-air-q4-gguf/resolve/main/neutts-air-Q4-0.gguf?download=true
   ```

---

## 🎮 Running VoiceForge

VoiceForge requires **two processes** running simultaneously:

### Terminal 1: Start the Web Interface

```bash
npm run dev
```

This starts the React frontend on `http://localhost:5173`

### Terminal 2: Start the AI Server

```bash
python server.py
```

This starts the Flask backend with GPU-accelerated voice synthesis on `http://localhost:5000`

Your browser should automatically open to the VoiceForge interface. Start cloning voices!

---

## 🔧 Manual Installation

<details>
<summary>Click here for step-by-step manual installation instructions</summary>

### Part 1: Frontend Setup

1. **Install Node.js**
   - Download from [nodejs.org](https://nodejs.org/)
   - Choose the LTS version

2. **Install Dependencies**
   ```bash
   npm install
   ```

### Part 2: Backend Setup

#### Step 1: System Dependencies

Install eSpeak NG for phonemization:

- **Debian/Ubuntu:**
  ```bash
  sudo apt-get update && sudo apt-get install espeak-ng
  ```

- **Fedora/CentOS:**
  ```bash
  sudo yum install espeak-ng
  ```

- **macOS:**
  ```bash
  brew install espeak
  ```

- **Windows:**
  - Download installer from [eSpeak NG Releases](https://github.com/espeak-ng/espeak-ng/releases)
  - Install to `C:\Program Files\eSpeak NG`
  - Add to system PATH or the code will auto-detect it

#### Step 2: Python Installation

1. Download Python 3.9+ from [python.org](https://www.python.org/downloads/)
2. **Important:** Check "Add Python to PATH" during installation

#### Step 3: Download AI Model

The neural TTS model is required (503 MB):

**[Download neutts-air-Q4-0.gguf](https://huggingface.co/neuphonic/neutts-air-q4-gguf/resolve/main/neutts-air-Q4-0.gguf)**

- Place the downloaded file in the project root directory (same folder as `server.py`)
- **Do not rename the file**

#### Step 4: Clone neuttsair Repository

```bash
git clone --depth 1 --filter=blob:none --sparse https://github.com/neuphonic/neutts-air.git neutts-air-repo
cd neutts-air-repo
git sparse-checkout set neuttsair
cd ..
mv neutts-air-repo/neuttsair .
rm -rf neutts-air-repo
```

#### Step 5: Install Python Dependencies

Create a virtual environment (recommended):

```bash
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/macOS
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements_server.txt
pip install llama-cpp-python
```

For GPU acceleration (NVIDIA GPUs with CUDA):

```bash
pip install llama-cpp-python --no-cache-dir
```

</details>

---

## 🎯 GPU Acceleration

VoiceForge automatically detects and uses your NVIDIA GPU if available:

- **Supported:** NVIDIA GPUs with CUDA 11.7+ or CUDA 12.x
- **Performance:** Up to 5-6x faster than CPU inference
- **Requirements:** 4GB+ VRAM recommended

The server will automatically fall back to CPU if GPU is unavailable.

**GPU Configuration Status:**
- Check console output when starting `server.py`
- Look for: `✅ AI Model loaded successfully - Running 100% on GPU!`

---

## 📁 Project Structure

```
VoiceForge/
├── components/          # React UI components
│   ├── Header.tsx       # App header with branding
│   ├── ReferenceInput.tsx  # Audio upload interface
│   └── GeneratedOutput.tsx # Audio playback component
├── services/            # API services
│   └── huggingFaceService.ts  # Backend communication
├── neuttsair/           # Neural TTS engine
│   └── neutts.py        # Core inference logic
├── server.py            # Flask backend server
├── App.tsx              # Main React application
├── index.html           # HTML entry point
├── tailwind.config.js   # Tailwind CSS configuration
├── neutts-air-Q4-0.gguf # AI model (download separately)
└── README.md            # This file
```

---

## 🛠️ Troubleshooting

### Common Issues

**Issue:** `espeak not installed on your system`
- **Windows:** Install eSpeak NG from the official releases
- **Linux:** `sudo apt-get install espeak-ng`
- **macOS:** `brew install espeak`

**Issue:** `ModuleNotFoundError: No module named 'llama_cpp'`
- Run: `pip install llama-cpp-python`

**Issue:** Model fails to load or crashes
- Ensure `neutts-air-Q4-0.gguf` is in the project root
- Check you have at least 4GB free RAM/VRAM
- Try CPU mode if GPU fails

**Issue:** Audio upload doesn't work
- Install FFmpeg for audio processing (optional but recommended)
- Windows: `choco install ffmpeg` or download from [ffmpeg.org](https://ffmpeg.org)

---

## 🎨 Technology Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling with custom animations

### Backend
- **Python 3.9+** - Server runtime
- **Flask** - Web framework
- **PyTorch** - Deep learning framework
- **NeuTTS Air** - Neural text-to-speech model
- **llama.cpp** - Fast model inference
- **eSpeak NG** - Phonemization engine

---

## 📝 Credits & Acknowledgments

VoiceForge is built on top of excellent open-source projects:

- **[NeuTTS Air](https://github.com/neuphonic/neutts-air)** by Neuphonic - The neural TTS engine
- **[llama.cpp](https://github.com/ggerganov/llama.cpp)** - Fast LLM inference
- **[eSpeak NG](https://github.com/espeak-ng/espeak-ng)** - Text-to-phoneme conversion

---

## 📜 License

This project is for educational and research purposes. Please respect the licenses of the underlying models and libraries.

---

## 🌟 Support

If you encounter issues:
1. Check the **Troubleshooting** section above
2. Ensure all prerequisites are installed correctly
3. Verify the AI model file is in the correct location
4. Check console output for detailed error messages

---

**Made with ❤️ using cutting-edge neural voice synthesis technology**
