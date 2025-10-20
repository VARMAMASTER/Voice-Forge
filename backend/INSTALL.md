# VoiceForge Backend - Installation Guide

## 🚀 Quick Install (GPU Accelerated)

### Windows

```bash
cd backend
install-gpu.bat
```

### Linux/macOS

```bash
cd backend
chmod +x install-gpu.sh
./install-gpu.sh
```

---

## 📋 Manual Installation

### Prerequisites

- **Python 3.9+**
- **NVIDIA GPU** with CUDA 12.x (for GPU acceleration)
- **CUDA Toolkit 12.x** installed
- **Visual Studio Build Tools** (Windows) or **build-essential** (Linux)

---

### Step 1: Create Virtual Environment

```bash
cd backend
python -m venv venv
```

**Activate:**
```bash
# Windows
venv\Scripts\activate

# Linux/macOS
source venv/bin/activate
```

---

### Step 2: Install PyTorch with CUDA

```bash
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu121
```

**Verify CUDA:**
```bash
python -c "import torch; print('CUDA available:', torch.cuda.is_available())"
```

Expected output: `CUDA available: True`

---

### Step 3: Install llama-cpp-python with CUDA

**Windows PowerShell:**
```powershell
$env:CMAKE_ARGS="-DGGML_CUDA=on -DCMAKE_CUDA_ARCHITECTURES=native"
$env:FORCE_CMAKE="1"
pip install llama-cpp-python --no-cache-dir --force-reinstall --upgrade
```

**Linux/macOS:**
```bash
CMAKE_ARGS="-DGGML_CUDA=on -DCMAKE_CUDA_ARCHITECTURES=native" \
FORCE_CMAKE=1 \
pip install llama-cpp-python --no-cache-dir --force-reinstall --upgrade
```

**This will take 5-10 minutes!** ⏱️

---

### Step 4: Install Remaining Dependencies

```bash
pip install -r requirements.txt
```

---

### Step 5: Download AI Model

The model file (503 MB) must be downloaded separately:

```bash
cd models
curl -L -O https://huggingface.co/neuphonic/neutts-air-q4-gguf/resolve/main/neutts-air-Q4-0.gguf
cd ..
```

Or download manually from: https://huggingface.co/neuphonic/neutts-air-q4-gguf

Place in: `backend/models/neutts-air-Q4-0.gguf`

---

### Step 6: Verify Installation

```bash
python -c "import torch; print('PyTorch:', torch.__version__)"
python -c "import torch; print('CUDA:', torch.cuda.is_available())"
python -c "import llama_cpp; print('llama-cpp:', llama_cpp.__version__)"
python -c "import flask; print('Flask installed')"
```

---

### Step 7: Start Server

```bash
python server.py
```

**Expected Output:**
```
Loading AI model from: backend/models/neutts-air-Q4-0.gguf...
Configuring model to run on GPU (NVIDIA GeForce GTX 1650)...
✅ AI Model loaded successfully - Running 100% on GPU!
   - Backbone: GPU (all layers offloaded)
   - Codec: CUDA
 * Running on http://127.0.0.1:5000
```

---

## 🐌 CPU-Only Installation (No GPU)

If you don't have an NVIDIA GPU or want CPU-only:

```bash
# Create venv
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Linux/macOS

# Install CPU version
pip install torch torchvision torchaudio
pip install llama-cpp-python
pip install -r requirements.txt
```

**Note:** CPU is 5-6x slower than GPU!

---

## 🔧 Troubleshooting

### Issue: `CUDA available: False`

**Solution:**
1. Check CUDA Toolkit installed: `nvcc --version`
2. Check GPU detected: `nvidia-smi`
3. Reinstall PyTorch with CUDA:
   ```bash
   pip install torch --force-reinstall --index-url https://download.pytorch.org/whl/cu121
   ```

### Issue: llama-cpp-python build fails

**Solution:**
1. Install Visual Studio Build Tools (Windows) or build-essential (Linux)
2. Try CPU version first: `pip install llama-cpp-python`
3. Check CMAKE installed: `cmake --version`

### Issue: `ModuleNotFoundError: No module named 'llama_cpp'`

**Solution:**
```bash
pip install llama-cpp-python --upgrade
```

### Issue: eSpeak not found

**Windows:**
- Download from: https://github.com/espeak-ng/espeak-ng/releases
- Install to: `C:\Program Files\eSpeak NG`

**Linux:**
```bash
sudo apt-get install espeak-ng
```

**macOS:**
```bash
brew install espeak
```

---

## 📊 Package Versions

This installation is tested with:

| Package | Version | Purpose |
|---------|---------|---------|
| Python | 3.9+ | Runtime |
| PyTorch | 2.4.0+cu121 | Deep learning |
| llama-cpp-python | 0.3.0+ | LLM inference |
| Flask | 3.0.0 | Web server |
| soundfile | 0.12.1 | Audio I/O |
| librosa | 0.10.1 | Audio processing |
| phonemizer | 3.2.1 | Text-to-phoneme |
| CUDA | 12.x | GPU acceleration |

---

## 🎯 Performance Expectations

### With GPU (NVIDIA GTX 1650+)
- Short text (50 chars): 2-3 seconds
- Medium text (200 chars): 4-6 seconds
- Long text (1000 chars): 10-15 seconds
- **5-6x faster than CPU**

### With CPU Only
- Short text (50 chars): 10-18 seconds
- Medium text (200 chars): 24-36 seconds
- Long text (1000 chars): 60-90 seconds

---

## ✅ Installation Complete!

Start the backend:
```bash
cd backend
python server.py
```

Start the frontend (in another terminal):
```bash
cd frontend
npm run dev
```

Open browser to: http://localhost:5173

---

**Happy voice cloning!** 🎤✨
