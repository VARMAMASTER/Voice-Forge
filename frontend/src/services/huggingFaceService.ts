
const API_URL = "http://127.0.0.1:5000/predict"; // URL for the local Python server

interface AudioData {
  name: string;
  data: string; // base64 encoded string
}

export async function generateSpeech(
  inputText: string,
  referenceAudio: AudioData,
  referenceTranscript: string
): Promise<string> {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        // The data format matches what the local Python server expects.
        data: [
          inputText,
          referenceAudio,
          referenceTranscript,
          null,
        ],
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Unknown error response from server.' }));
      throw new Error(`API request failed with status ${response.status}: ${errorData.error || 'Unknown server error'}`);
    }

    const result = await response.json();

    if (result.error) {
        throw new Error(`Server Error: ${result.error}`);
    }

    // The successful response structure from our local server
    const outputAudio = result?.data?.[0]?.data;
    if (!outputAudio) {
      throw new Error("Invalid response format from server. No audio data found.");
    }

    return outputAudio;
  } catch (error) {
    console.error("Error in generateSpeech:", error);
    if (error instanceof TypeError && error.message.includes('Failed to fetch')) {
        throw new Error('Connection failed. Please ensure the local Python server is running. See README.md for instructions.');
    }
    if (error instanceof Error) {
        throw new Error(`Failed to generate speech: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating speech.");
  }
}
