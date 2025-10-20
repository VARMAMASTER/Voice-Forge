#!/bin/bash
set -e

# Define colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[0;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}#################################################################"
echo -e "#                                                               #"
echo -e "#         NeuTTS Air Voice Cloning - Automated Setup            #"
echo -e "#                                                               #"
echo -e "#################################################################${NC}"
echo
echo "This script will:"
echo "1. Check for required software (Node.js, Python, curl)."
echo "2. Install frontend and backend dependencies."
echo "3. Download the 1.5 GB AI model file."
echo
read -p "Press Enter to continue..."
echo

# Function to check if a command exists
check_command() {
    if ! command -v $1 &> /dev/null; then
        echo -e "${RED}[ERROR] Command not found: $1. Please install it first.${NC}"
        exit 1
    fi
}

echo -e "${YELLOW}--- Checking Prerequisites ---${NC}"
check_command node
check_command npm
check_command python3
check_command pip3
check_command curl
# Install espeak-ng if not already installed
if ! command -v espeak-ng &> /dev/null; then
    echo "espeak-ng not found, installing..."
    if [ -f /etc/debian_version ]; then
        sudo apt-get update
        sudo apt-get install -y espeak-ng
    elif [ -f /etc/redhat-release ]; then
        sudo yum install -y espeak-ng
    elif [[ "$OSTYPE" == "darwin"* ]]; then
        brew install espeak
    else
        echo -e "${RED}[ERROR] Unsupported OS for automatic espeak-ng installation. Please install it manually.${NC}"
        exit 1
    fi
fi
echo -e "${GREEN}[OK] All required software is installed.${NC}"
echo

echo -e "${YELLOW}--- Step 1: Installing Frontend Dependencies (npm) ---${NC}"
npm install
echo -e "${GREEN}[OK] Frontend dependencies installed successfully.${NC}"
echo

echo -e "${YELLOW}--- Step 2: Installing Backend Dependencies (pip) ---${NC}"
pip3 install -r requirements_server.txt
echo -e "${GREEN}[OK] Backend dependencies installed successfully.${NC}"
echo
echo -e "${YELLOW}--- Installing llama-cpp-python ---${NC}"
pip3 install llama-cpp-python
echo -e "${GREEN}[OK] llama-cpp-python installed successfully.${NC}"
echo
echo -e "${YELLOW}--- Cloning neutts-air source code ---${NC}"
# Remove the directory if it already exists to ensure a fresh clone
if [ -d "neuttsair" ]; then
    echo "Removing existing neuttsair directory."
    rm -rf neuttsair
fi
if [ -d "neutts-air-repo" ]; then
    rm -rf neutts-air-repo
fi
git clone --depth 1 --filter=blob:none --sparse https://github.com/neuphonic/neutts-air.git neutts-air-repo
cd neutts-air-repo
git sparse-checkout set neuttsair > /dev/null 2>&1
cd ..
mv neutts-air-repo/neuttsair .
rm -rf neutts-air-repo
echo -e "${GREEN}[OK] neuttsair source code cloned successfully.${NC}"
echo

echo -e "${YELLOW}--- Step 3: Downloading AI Model ---${NC}"
MODEL_FILE="neutts-air-Q4-0.gguf"
MODEL_URL="https://huggingface.co/neuphonic/neutts-air-q4-gguf/resolve/main/neutts-air-Q4-0.gguf"

if [ -f "$MODEL_FILE" ]; then
    # Check if the file size is greater than 500MB
    FILE_SIZE=$(stat -c%s "$MODEL_FILE")
    if [ $FILE_SIZE -gt 500000000 ]; then
        echo -e "${GREEN}[OK] AI Model file already exists and is valid. Skipping download.${NC}"
    else
        echo -e "${YELLOW}AI Model file is corrupted. Re-downloading...${NC}"
        rm "$MODEL_FILE"
        curl -L --fail -o "$MODEL_FILE" "$MODEL_URL"
        echo -e "${GREEN}[OK] AI Model downloaded successfully.${NC}"
    fi
else
    echo "This may take a while depending on your internet connection..."
    curl -L --fail -o "$MODEL_FILE" "$MODEL_URL"
    echo -e "${GREEN}[OK] AI Model downloaded successfully.${NC}"
fi
echo

echo -e "${GREEN}#################################################################"
echo -e "#                                                               #"
echo -e "#                SETUP COMPLETE!                                #"
echo -e "#                                                               #"
echo -e "#################################################################${NC}"
echo
echo "To run the application, you need to open TWO terminal windows:"
echo
echo "1. In the FIRST terminal, run:"
echo -e "   ${YELLOW}npm run dev${NC}"
echo
echo "2. In the SECOND terminal, run:"
echo -e "   ${YELLOW}python server.py${NC}"
echo
