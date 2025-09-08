
import { GoogleGenAI, Type } from "@google/genai";

// Fix: Initialize the Gemini client using the API key from environment variables as per guidelines.
// The API key is sourced from the `process.env.API_KEY` environment variable.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// AI-driven search functions have been removed to switch to a static, predefined room catalog.
// The application now uses the data from `constants.ts` for room listings and details.
