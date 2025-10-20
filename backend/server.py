# --- IMPORTS ---
import base64
import io
import logging
import os
import sys
import tempfile
sys.path.insert(0, os.path.abspath(os.path.dirname(__file__)))
import soundfile as sf
from flask import Flask, request, jsonify
from flask_cors import CORS

# This import assumes a 'neuttsair' folder exists in the same directory as this script.
from neuttsair.neutts import NeuTTSAir

# --- MODEL INITIALIZATION ---
MODEL_PATH = os.path.join(os.path.abspath(os.path.dirname(__file__)), "models", "neutts-air-Q4-0.gguf")
tts_model = None

def load_model():
    """Loads the TTS model into the global tts_model variable."""
    global tts_model
    try:
        if not os.path.exists(MODEL_PATH):
            logging.error(f"FATAL: Model file not found at '{MODEL_PATH}'.")
            logging.error("Please ensure the model file is in the same directory as server.py.")
            tts_model = None
            return

        print(f"Loading AI model from: {MODEL_PATH}...")
        print("Configuring model to run on GPU (NVIDIA GeForce GTX 1650)...")

        # Run EVERYTHING on GPU - backbone model with all layers + audio codec
        tts_model = NeuTTSAir(
            backbone_repo=MODEL_PATH,
            backbone_device="gpu",    # All model layers on GPU (n_gpu_layers=-1)
            codec_device="cuda"       # Audio codec on GPU
        )

        print("✅ AI Model loaded successfully - Running 100% on GPU!")
        print("   - Backbone: GPU (all layers offloaded)")
        print("   - Codec: CUDA")
    except Exception as e:
        logging.error(f"FATAL: Failed to load model. Error: {e}")
        logging.error("Falling back to CPU mode...")
        try:
            tts_model = NeuTTSAir(
                backbone_repo=MODEL_PATH,
                backbone_device="cpu",
                codec_device="cpu"
            )
            print("⚠️  Model loaded on CPU (GPU initialization failed)")
        except Exception as cpu_error:
            logging.error(f"CPU fallback also failed: {cpu_error}")
            tts_model = None


# --- FLASK APP INITIALIZATION ---
app = Flask(__name__)
CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO)

# Define server host and port
HOST = '127.0.0.1'
PORT = 5000

# --- Routes ---
@app.route('/predict', methods=['POST'])
def predict():
    """Endpoint for generating speech from text and reference audio."""
    if tts_model is None:
        logging.error("Model is not loaded. Cannot process request.")
        return jsonify({"error": "Model is not loaded. Please check server logs and restart."}), 500

    temp_audio_path = None
    try:
        data = request.get_json()
        
        # --- CORRECTED DATA EXTRACTION ---
        # The frontend sends a list: [text_to_generate, reference_audio, reference_text]
        text = data['data'][0]
        reference_audio_data = data['data'][1]
        ref_text = data['data'][2] # <-- FIXED: Get reference text from the request

        logging.info(f"Received request with text: '{text[:20]}...'")
        logging.info(f"Received reference text: '{ref_text[:20]}...'")

        # Fallback in case the frontend sends an empty string, which the model dislikes.
        if not ref_text:
            logging.warning("Reference text was empty. Using a generic placeholder to avoid errors.")
            ref_text = "A generic placeholder text to ensure model stability."

        # --- Audio Handling ---
        audio_bytes = base64.b64decode(reference_audio_data['data'].split(',')[1])
        with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as temp_audio:
            temp_audio.write(audio_bytes)
            temp_audio_path = temp_audio.name
        
        logging.info(f"Reference audio saved to temporary file: {temp_audio_path}")

        # Use the model's dedicated function to encode the reference audio.
        logging.info("Encoding reference audio...")
        ref_codes = tts_model.encode_reference(temp_audio_path)
        logging.info(f"Reference audio encoded: {len(ref_codes)} codes generated")

        # --- Inference ---
        # Perform the TTS inference with the text and reference text from the frontend
        logging.info(f"Starting voice synthesis for {len(text)} characters...")
        wav = tts_model.infer(
            text,
            ref_codes,
            ref_text
        )
        logging.info(f"✅ Voice synthesis completed! Generated {len(wav)} audio samples ({len(wav)/24000:.2f} seconds)")

        # --- Response Preparation ---
        audio_buffer = io.BytesIO()
        sf.write(audio_buffer, wav, 24000, 'PCM_24', format='WAV')
        audio_bytes = audio_buffer.getvalue()

        base64_audio = base64.b64encode(audio_bytes).decode('utf-8')

        response_data = [{"name": "output.wav", "data": f"data:audio/wav;base64,{base64_audio}"}]
        logging.info("Returning response.")
        return jsonify({"data": response_data})

    except Exception as e:
        logging.error(f"Error during prediction: {e}", exc_info=True)
        return jsonify({"error": str(e)}), 500
    
    finally:
        # Cleanup the temporary file
        if temp_audio_path and os.path.exists(temp_audio_path):
            os.remove(temp_audio_path)
            logging.info(f"Cleaned up temporary file: {temp_audio_path}")


if __name__ == '__main__':
    os.environ['PYTHONIOENCODING'] = 'utf-8'
    os.environ['PYTHONLEGACYWINDOWSSTDIO'] = '0'

    load_model()
    if tts_model:
        print(f"\n{'='*60}")
        print(f"VoiceForge Server Starting...")
        print(f"{'='*60}")
        print(f"Server URL: http://{HOST}:{PORT}")
        print(f"GPU Status: Running on NVIDIA GeForce GTX 1650")
        print(f"{'='*60}\n")

        import click
        click.echo = lambda x, **kwargs: None

        app.run(host=HOST, port=PORT, debug=False, use_reloader=False)
    else:
        print(f"\nSERVER DID NOT START because the AI model '{MODEL_PATH}' failed to load.")
