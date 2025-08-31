
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import type { Handler } from "@netlify/functions";

// This function runs in a Node.js environment on Netlify, not in the browser.
// The API key should be set as an environment variable in the Netlify UI.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' }),
      headers: { 'Content-Type': 'application/json' },
    };
  }

  if (!process.env.API_KEY) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "API key is not configured on the server." }),
        headers: { 'Content-Type': 'application/json' },
      };
  }

  try {
    const { base64Image, mimeType } = JSON.parse(event.body || '{}');

    if (!base64Image || !mimeType) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing image data in the request.' }),
        headers: { 'Content-Type': 'application/json' },
      };
    }

    const imagePart = {
      inlineData: {
        mimeType: mimeType,
        data: base64Image,
      },
    };

    const textPart = {
      text: "Extract all text from this image. Format the output into well-structured paragraphs. Merge consecutive lines that belong to the same paragraph. Use double newlines to separate paragraphs. If the image contains text with intentional line breaks (like poetry, addresses, or lists), please preserve them. If no text is found, return an empty string."
    };

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ parts: [imagePart, textPart] }],
    });

    const text = response.text.trim();

    return {
      statusCode: 200,
      body: JSON.stringify({ text }),
      headers: { 'Content-Type': 'application/json' },
    };

  } catch (error) {
    console.error("Error in Netlify function:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "An internal error occurred while processing the image." }),
      headers: { 'Content-Type': 'application/json' },
    };
  }
};

export { handler };
