import { GoogleGenAI, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// -- Text Chat Logic --

export const generateTutorResponse = async (
  history: { role: string; text: string }[],
  currentMessage: string,
  unitContext: string
): Promise<string> => {
  try {
    const systemPrompt = `
      You are a friendly and encouraging English tutor for a primary school student.
      The student is currently studying: ${unitContext}.
      Keep your answers simple, clear, and related to this topic if possible.
      If the user asks for a translation, provide it.
      If the user speaks Chinese, reply in a mix of simple English and Chinese to help them learn.
      Encourage them to speak English.
      Keep responses under 50 words unless asked for an explanation.
    `;

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemPrompt,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const response = await chat.sendMessage({ message: currentMessage });
    return response.text || "I'm sorry, I didn't catch that. Could you say it again?";
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    
    // Robust error checking for nested objects or different SDK error structures
    const errString = JSON.stringify(error);
    const errMsg = error.message || (error.error ? error.error.message : '') || '';

    // Check for specific RPC/Network errors typical in some environments (e.g. ad blockers)
    if (
      errMsg.includes('Rpc failed') || 
      errMsg.includes('xhr error') || 
      errString.includes('Rpc failed') ||
      error.code === 500 ||
      error.status === 500
    ) {
       return "Network Error: Unable to connect to AI. Please check if an ad-blocker or firewall is blocking the connection to Google services.";
    }

    return "Sorry, I am having trouble thinking right now. Please try again later.";
  }
};


// -- Text to Speech Logic --

// Singleton AudioContext to prevent resource exhaustion (limit of ~6 contexts in browsers)
let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
  }
  return audioContext;
}

// Helper to decode base64
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

// Helper to decode audio data to AudioBuffer
async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  // Create a new Int16Array view. 
  // Note: We assume the data byte length is even. 
  // If data.buffer is larger than data (e.g. from a larger allocation), we must respect byteOffset and byteLength.
  const dataInt16 = new Int16Array(data.buffer, data.byteOffset, data.byteLength / 2);
  
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const playTextToSpeech = async (text: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

    if (!base64Audio) {
      throw new Error("No audio data received");
    }

    const ctx = getAudioContext();
    
    // Resume context if it was suspended (browser policy requires user interaction)
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    const outputNode = ctx.createGain();
    outputNode.connect(ctx.destination);

    const audioBuffer = await decodeAudioData(
      decode(base64Audio),
      ctx,
      24000,
      1,
    );

    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(outputNode);
    source.start();

    // Return a promise that resolves when the audio finishes playing
    return new Promise<boolean>((resolve) => {
      source.onended = () => resolve(true);
    });

  } catch (error) {
    console.error("TTS Error:", error);
    return false;
  }
};