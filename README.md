# Elder Futhark Runes Learning App

An interactive web application for learning the Elder Futhark runic alphabet, featuring AI-powered chat assistance and advanced handwriting recognition through Google Gemini AI.

<img width="1436" alt="Screenshot 2025-03-29 at 16 12 50" src="https://github.com/user-attachments/assets/2dd65a02-3c58-40a7-9339-c6c79bd88b57" />


<img width="1346" alt="Screenshot 2025-03-08 at 12 40 29" src="https://github.com/user-attachments/assets/5791259f-86c0-4756-9c53-f97dc09d357c" />

<img width="858" alt="Screenshot 2025-03-29 at 16 13 48" src="https://github.com/user-attachments/assets/b04da9c5-ce15-40fd-8ea9-9541ef43fe04" />

## Live Demo

Try the app live at: https://elder-futhark-runes.vercel.app/

## Features

- **AI-Powered Chat Interface**: Ask questions about runes and get informative responses powered by Google Gemini 2.0 Flash
- **Interactive Learning Cards**: Flip cards showing all 24 Elder Futhark runes with their meanings and Latin equivalents
- **Advanced Drawing Recognition**: Practice drawing runes with high-resolution canvas (600x600px) and get AI-powered feedback
  - Intelligent image preprocessing (binarization & contrast enhancement) for improved recognition accuracy
  - Lenient, encouraging AI evaluation system
  - Real-time feedback with specific improvement suggestions

## Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
  - Canvas API with advanced image preprocessing
  - High-resolution drawing capture (600x600px)
- **Backend**: Node.js, Express
- **AI Integration**: Google Gemini 2.0 Flash (for chat and vision-based drawing evaluation)
  - 100x more cost-effective than GPT-4o
  - Superior handwriting recognition capabilities
- **Image Processing**: Client-side binarization and contrast enhancement
- **Animations**: CSS transitions for card flips and UI elements
- **Hosting**: Vercel for seamless deployment

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/AnjaBuckley/elder-futhark-runes-app.git
   cd elder-futhark-runes-app
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the root directory with your Google Gemini API key:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=3000
   ```

   Get your free Gemini API key at: https://makersuite.google.com/app/apikey

4. Start the server:
   ```
   npm start
   ```

5. Open your browser and navigate to `http://localhost:3000`

## Deployment

This application is deployed on Vercel. To deploy your own version:

1. Fork this repository
2. Install Vercel CLI: `npm install -g vercel`
3. Run `vercel` from the project directory
4. Follow the prompts to set up your project
5. Add your Gemini API key as an environment variable in Vercel dashboard:
   - Environment variable name: `GEMINI_API_KEY`
   - Value: Your API key from https://makersuite.google.com/app/apikey

## How to Use

### Home Page
- Type questions about Elder Futhark runes in the chat interface
- Click on example prompts for quick information
- Use the "Start Learning Runes" button to navigate to the learning section

### Learning Page
- Browse through all 24 Elder Futhark runes
- Click on any card to flip it and reveal details about the rune
- Learn the name, Latin equivalent, and meaning of each rune

### Test Page
- Practice drawing runes with your mouse or finger
- Submit your drawing for evaluation
- Receive AI-powered feedback on your drawing accuracy
- Click "Next Rune" to practice another random rune

## Future Enhancements

- User accounts to track learning progress
- Audio pronunciation of rune names
- Mobile app version
- Expanded historical context and usage examples

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Information about Elder Futhark runes sourced from historical texts and academic resources
- Google Gemini AI for providing the advanced vision and language models that power the chat functionality and drawing evaluation
- Vercel for hosting the application
- All contributors and testers who helped improve this application

## Recent Improvements (2025)

- ✨ Upgraded to Google Gemini 2.0 Flash for 100x cost savings and better handwriting recognition
- 🎨 Increased canvas resolution from 300x300 to 600x600 pixels for better drawing capture
- 🔍 Added intelligent image preprocessing (binarization & contrast enhancement)
- 💪 Increased stroke width for clearer drawing recognition
- 🎯 Enhanced AI prompts for more encouraging and accurate feedback
- ⚡ Improved error handling and input validation
