@echo off
echo ====================================================================
echo        VoiceForge - GPU Installation Script (Windows)
echo ====================================================================
echo.
echo This script will install all dependencies with GPU support
echo Requirements: NVIDIA GPU with CUDA 12.x
echo.
pause

:: Check if venv exists
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to create virtual environment
        exit /b 1
    )
)

:: Activate venv
echo Activating virtual environment...
call venv\Scripts\activate.bat
if %errorlevel% neq 0 (
    echo [ERROR] Failed to activate virtual environment
    exit /b 1
)

:: Upgrade pip
echo Upgrading pip...
python -m pip install --upgrade pip

:: Install PyTorch with CUDA 12.1 (compatible with CUDA 12.x)
echo.
echo ====================================================================
echo Installing PyTorch with CUDA 12.1 support...
echo ====================================================================
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu121
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install PyTorch with CUDA
    exit /b 1
)

:: Verify CUDA installation
echo.
echo Verifying CUDA support...
python -c "import torch; print('CUDA available:', torch.cuda.is_available()); print('CUDA version:', torch.version.cuda); print('GPU:', torch.cuda.get_device_name(0) if torch.cuda.is_available() else 'N/A')"

:: Install llama-cpp-python with CUDA
echo.
echo ====================================================================
echo Installing llama-cpp-python with CUDA support...
echo ====================================================================
echo This may take 5-10 minutes...
set CMAKE_ARGS=-DGGML_CUDA=on -DCMAKE_CUDA_ARCHITECTURES=native
set FORCE_CMAKE=1
pip install llama-cpp-python --no-cache-dir --force-reinstall --upgrade
if %errorlevel% neq 0 (
    echo [WARNING] CUDA build failed, trying CPU fallback...
    set CMAKE_ARGS=
    set FORCE_CMAKE=
    pip install llama-cpp-python
)

:: Install remaining dependencies
echo.
echo ====================================================================
echo Installing remaining dependencies...
echo ====================================================================
pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install dependencies
    exit /b 1
)

:: Verify installation
echo.
echo ====================================================================
echo Verifying installation...
echo ====================================================================
python -c "import torch; import llama_cpp; import flask; print('\n[SUCCESS] All packages installed!')"
python -c "import torch; print('\nCUDA Available:', torch.cuda.is_available())"
python -c "import torch; print('PyTorch version:', torch.__version__)"
python -c "import llama_cpp; print('llama-cpp-python version:', llama_cpp.__version__)"

echo.
echo ====================================================================
echo Installation complete!
echo ====================================================================
echo.
echo To start the server:
echo   python server.py
echo.
echo Expected output:
echo   - AI Model loaded successfully - Running 100%% on GPU!
echo.
pause
