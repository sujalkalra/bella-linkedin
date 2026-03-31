import { parseCustomTags } from '../utils/unicodeSlicer';

export async function formatLinkedInPost(text) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Gemini API key is missing. Please add it to the Vercel variables or .env file.");
  }
  
  const prompt = `You are a world-class expert LinkedIn ghostwriter and content formatter.
Your task is to take the following raw post and intuitively format it to make it highly engaging and professional.

INSTRUCTIONS:
1. Identify proper nouns, key intent words, strong metrics, or main takeaways and enclose them in [b] and [/b] to make them bold. Make sure not to bold entire sentences, just the key phrases.
2. Identify quotes, subtle thoughts, or secondary ideas and enclose them in [i] and [/i] to make them italic.
3. Use emojis where appropriate to add flavor (do not overdo it).
4. Ensure the layout is clean with proper line breaks (short paragraphs perform best on LinkedIn).
5. Add relevant bullet points if the text lists things.
6. RETURN ONLY the formatted text with the [b] and [i] tags. DO NOT use markdown like ** or _.

Raw Text:
${text}`;

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.6 }
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.message || "Failed to fetch from Gemini AI");
    }

    const data = await response.json();
    const rawOutput = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
    
    // Process tags to LinkedIn-compatible unicode characters
    return parseCustomTags(rawOutput);
  } catch (error) {
    throw new Error(error.message || "An unexpected error occurred during formatting.");
  }
}
