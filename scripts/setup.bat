@echo off

echo #################################################################
echo #                                                               #
echo #         NeuTTS Air Voice Cloning - Automated Setup            #
echo #                                                               #
echo #################################################################
echo.
echo This script will:
echo 1. Check for required software and files.
echo 2. Install external and local dependencies.
echo 3. Download the AI model file.
echo.
set /p "dummy=Press Enter to continue..."
echo.

:: --- Checking Prerequisites ---
echo --- Checking Prerequisites ---
where node >nul 2>nul || (echo [ERROR] node is not installed. && exit /b 1)
where npm >nul 2>nul || (echo [ERROR] npm is not installed. && exit /b 1)
where python >nul 2>nul || (echo [ERROR] python is not installed. && exit /b 1)
where pip >nul 2>nul || (echo [ERROR] pip is not installed. && exit /b 1)
where curl >nul 2>nul || (echo [ERROR] curl is not installed. && exit /b 1)
echo [OK] All required software is installed.
echo.

:: Check for necessary configuration files
if not exist "package.json" (
    echo [ERROR] 'package.json' not found. Please ensure you are in the correct project directory.
    exit /b 1
)
if not exist "requirements_server.txt" (
    echo [ERROR] 'requirements_server.txt' not found. Please ensure you are in the correct project directory.
    exit /b 1
)

:: --- Step 1: Installing Frontend Dependencies (npm) ---
echo --- Step 1: Installing Frontend Dependencies (npm) ---
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Frontend dependency installation failed. Please check the npm errors above.
    exit /b 1
)
echo [OK] Frontend dependencies installed successfully.
echo.

:: --- Step 2: Installing Backend Dependencies (pip) ---
echo --- Step 2: Installing Backend Dependencies (pip) ---
echo Installing requirements from requirements_server.txt...
call pip install -r requirements_server.txt
if %errorlevel% neq 0 (
    echo [ERROR] Backend dependency installation failed. Please check the pip errors above.
    exit /b 1
)
echo.
echo Installing llama-cpp-python...
call pip install llama-cpp-python
if %errorlevel% neq 0 (
    echo [ERROR] llama-cpp-python installation failed. Please check the pip errors above.
    exit /b 1
)
echo.
echo --- Cloning neutts-air source code ---
if exist "neuttsair" (
    echo Removing existing neuttsair directory.
    rmdir /s /q neuttsair
)
if exist "neutts-air-repo" (
    rmdir /s /q neutts-air-repo
)
git clone --depth 1 --filter=blob:none --sparse https://github.com/neuphonic/neutts-air.git neutts-air-repo
cd neutts-air-repo
git sparse-checkout set neuttsair > nul 2>&1
cd ..
move neutts-air-repo\neuttsair .
rmdir /s /q neutts-air-repo
echo [OK] neuttsair source code cloned successfully.
echo [OK] Backend dependencies installed successfully.
echo.

:: --- Step 3: Downloading AI Model ---
echo --- Step 3: Downloading AI Model ---
set "MODEL_FILE=neutts-air-Q4-0.gguf"
set "MODEL_URL=https://huggingface.co/neuphonic/neutts-air-q4-gguf/resolve/main/neutts-air-Q4-0.gguf"

if exist "%MODEL_FILE%" (
    for %%I in ("%MODEL_FILE%") do set "FILESIZE=%%~zI"
    if %FILESIZE% GTR 500000000 (
        echo [OK] AI Model file already exists and is valid. Skipping download.
    ) else (
        echo [WARNING] AI Model file is corrupted. Re-downloading...
        del "%MODEL_FILE%"
        curl -L --fail -o "%MODEL_FILE%" "%MODEL_URL%"
        if %errorlevel% neq 0 (
            echo [ERROR] Failed to download the AI model. Please check your internet connection or the URL.
            if exist "%MODEL_FILE%" del "%MODEL_FILE%"
            exit /b 1
        )
        echo [OK] AI Model downloaded successfully.
    )
) else (
    echo This may take a while depending on your internet connection...
    curl -L --fail -o "%MODEL_FILE%" "%MODEL_URL%"
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to download the AI model. Please check your internet connection or the URL.
        if exist "%MODEL_FILE%" del "%MODEL_FILE%"
        exit /b 1
    )
    echo [OK] AI Model downloaded successfully.
)
echo.

echo #################################################################
echo #                                                               #
echo #                SETUP COMPLETE!                                #
echo #                                                               #
echo #################################################################
echo.
echo To run the application, you need to open TWO terminal windows:
echo.
echo 1. In the FIRST terminal, run:
echo    npm run dev
echo.
echo 2. In the SECOND terminal, run:
echo    python server.py
echo.
pause