const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Increased limit for base64 images
app.use(express.static('public')); // Serve your static files

// Configure Google Gemini AI
if (!process.env.GEMINI_API_KEY) {
  console.error('ERROR: GEMINI_API_KEY not found in environment variables');
  console.error('Please add GEMINI_API_KEY to your .env file');
  console.error('Get your API key from: https://makersuite.google.com/app/apikey');
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Simplified runes data for reference
const runesData = [
  { name: "Fehu", symbol: "ᚠ" },
  { name: "Uruz", symbol: "ᚢ" },
  { name: "Thurisaz", symbol: "ᚦ" },
  { name: "Ansuz", symbol: "ᚨ" },
  { name: "Raido", symbol: "ᚱ" },
  { name: "Kenaz", symbol: "ᚲ" },
  { name: "Gebo", symbol: "ᚷ" },
  { name: "Wunjo", symbol: "ᚹ" },
  { name: "Hagalaz", symbol: "ᚺ" },
  { name: "Naudhiz", symbol: "ᚾ" },
  { name: "Isaz", symbol: "ᛁ" },
  { name: "Jera", symbol: "ᛃ" },
  { name: "Eihwaz", symbol: "ᛇ" },
  { name: "Perthro", symbol: "ᛈ" },
  { name: "Algiz", symbol: "ᛉ" },
  { name: "Sowilo", symbol: "ᛊ" },
  { name: "Tiwaz", symbol: "ᛏ" },
  { name: "Berkano", symbol: "ᛒ" },
  { name: "Ehwaz", symbol: "ᛖ" },
  { name: "Mannaz", symbol: "ᛗ" },
  { name: "Laguz", symbol: "ᛚ" },
  { name: "Ingwaz", symbol: "ᛜ" },
  { name: "Dagaz", symbol: "ᛞ" },
  { name: "Othala", symbol: "ᛟ" }
];

// Detailed descriptions of each rune's shape
const runeDescriptions = {
  "fehu": "resembles the letter F with two horizontal lines extending to the right from a vertical line",
  "uruz": "looks like a pointed arch or an upside-down U with the bottom ends extending outward",
  "thurisaz": "resembles a thorn or the number 4 without the horizontal line",
  "ansuz": "looks like an F with the top horizontal line angled upward",
  "raido": "resembles the letter R without the curved part, just a vertical line with a diagonal line extending from the middle",
  "kenaz": "looks like a less-than sign < or an angular C",
  "gebo": "resembles the letter X",
  "wunjo": "looks like the letter P rotated to the left, with a vertical line and an angular flag",
  "hagalaz": "resembles the letter H with the horizontal line slanted",
  "naudhiz": "looks like a slanted I with a diagonal line crossing it",
  "isaz": "a simple vertical line |",
  "jera": "resembles a mirrored C with another C, forming a year symbol",
  "eihwaz": "looks like a vertical line with two short diagonal lines in the middle pointing upward",
  "perthro": "resembles a modified P with an open top",
  "algiz": "looks like a Y with a straight stem",
  "sowilo": "resembles a lightning bolt or the letter S",
  "tiwaz": "resembles an arrow pointing upward ↑",
  "berkano": "resembles the letter B without the vertical line connecting the curves",
  "ehwaz": "looks like the letter M with vertical rather than diagonal lines",
  "mannaz": "resembles two vertical lines connected by diagonal lines forming an M shape",
  "laguz": "resembles the letter L with the vertical line extending below the horizontal",
  "ingwaz": "resembles a diamond ◊",
  "dagaz": "looks like an hourglass on its side or two triangles touching at their points",
  "othala": "resembles a diamond with two legs extending from the bottom corners"
};

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;

    // Validate input
    if (!message || message.trim().length === 0) {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (message.length > 1000) {
      return res.status(400).json({ error: 'Message too long (max 1000 characters)' });
    }

    // Use Gemini 2.0 Flash for chat
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    const prompt = `You are a knowledgeable expert on Elder Futhark runes. Provide accurate, concise information about their history, meanings, and usage.

User question: ${message}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.json({ response: text });
  } catch (error) {
    console.error('Error with Gemini API:', error);
    res.status(500).json({
      error: 'Failed to get response from AI',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

app.post('/api/evaluate-drawing', async (req, res) => {
  try {
    const { imageData, runeName } = req.body;

    // Validate input
    if (!imageData || !runeName) {
      return res.status(400).json({ error: 'Image data and rune name are required' });
    }

    // Find the correct rune symbol
    const runeInfo = runesData.find(rune => rune.name.toLowerCase() === runeName.toLowerCase());
    const runeSymbol = runeInfo ? runeInfo.symbol : '?';

    // Convert base64 data URL to the format Gemini expects
    const base64Data = imageData.replace(/^data:image\/\w+;base64,/, '');

    // Use Gemini 2.0 Flash with vision capabilities
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    // Prepare the image part for Gemini
    const imagePart = {
      inlineData: {
        data: base64Data,
        mimeType: "image/png"
      }
    };

    // Create a comprehensive prompt
    const prompt = `You are an encouraging teacher of Elder Futhark runes. Analyze this hand-drawn image and determine if it resembles the Elder Futhark rune "${runeName}" (${runeSymbol}).

Be LENIENT in your evaluation - consider it a match if the basic shape is recognizable, even with imperfections. Students are learning!

The rune "${runeName}" (${runeSymbol}) ${runeDescriptions[runeName.toLowerCase()] || 'has its unique shape'}.

Provide a score from 0-10 where:
- 4-10: The drawing is recognizable as the rune (SUCCESS - this is what we want to see!)
- 0-3: The drawing is not recognizable enough yet (needs improvement)

Instructions:
1. Start your response with EITHER "Yes, this drawing matches" OR "Not quite, but you're making progress"
2. Give encouraging, specific feedback
3. Mention the score (X/10)
4. Always include the correct rune symbol (${runeSymbol}) in your response
5. Describe the key features of the rune
6. If not a match, give 1-2 specific suggestions for improvement

Remember: Focus on what they got RIGHT first, then gently suggest improvements!`;

    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const feedback = response.text();

    // Lenient success determination - look for positive indicators
    const success = feedback.toLowerCase().startsWith("yes, this drawing matches") ||
                   feedback.toLowerCase().includes("yes, this matches") ||
                   feedback.toLowerCase().includes("good job") ||
                   feedback.toLowerCase().includes("well done") ||
                   feedback.toLowerCase().includes("excellent") ||
                   feedback.toLowerCase().includes("great job") ||
                   (feedback.toLowerCase().includes("score") &&
                    /([4-9]|10)\s*\/\s*10/.test(feedback.toLowerCase()));

    res.json({
      success,
      message: feedback
    });
  } catch (error) {
    console.error('Error with drawing evaluation:', error);
    console.error('Error details:', error.message);
    res.status(500).json({
      error: 'Failed to evaluate drawing',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 