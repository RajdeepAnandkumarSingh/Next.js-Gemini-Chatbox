💬 Gemini Chatbot Component


⚡ “A sleek, drop-in AI chatbox powered by Next.js and Google Gemini.”

A modern AI-powered chatbot built with Next.js (App Router) and Google Gemini API.
This project features a sleek chat interface, dynamic background video, and secure API handling—making it both developer-friendly and visually engaging.

✨ Features

Conversational Memory → The chatbot remembers context across messages for natural follow-up interactions.

Modern UI → Dark-themed, responsive chat interface with WhatsApp-style background, smooth animations, and typing indicators.

Dynamic Background → Fullscreen video wallpaper with an optional dark overlay for readability.

Easy Integration → Provided as a standalone <Chatbox /> component that can be dropped into any Next.js page.

Secure API Handling → All Gemini API calls run through a Next.js API route, keeping your API key safe from the client.

Typing Indicator → Animated dots appear while the bot is generating a response.

Error Handling → Graceful fallbacks in case the API request fails.

🛠 Tech Stack

Framework: Next.js (App Router)

Language: TypeScript

AI: Google Generative AI (Gemini 1.5 Flash)

Styling: CSS Modules (scoped, component-level styles)

UI Enhancements: React Icons, custom animations

Video Support: MP4 background integration

📂 Project Structure
/app
 ├── layout.tsx          # Root layout with metadata and fonts
 ├── globals.css         # Global styles (dark/light theme)
 ├── page.tsx            # Main page with background video and Chatbox
 ├── page.module.css     # Styles for background video & fade-in effect
 └── components/
     ├── Chatbox.tsx     # Core chatbot component
     └── Chatbox.module.css # Styles for chat UI
/public
 └── background.mp4      # Video wallpaper
.env.local               # Environment variables (API keys)

⚡ Installation

Clone the repository

git clone https://github.com/your-username/gemini-chatbot-component.git


Navigate into the project

cd gemini-chatbot-component


Install dependencies

npm install


Set up environment variables
Create a .env.local file in the root directory and add:

GOOGLE_API_KEY="YOUR_API_KEY_HERE"


Run the development server

npm run dev


Visit http://localhost:3000
 in your browser.

🎯 Demo Flow

User types a message into the chatbox.

Message is shown in a user bubble and sent to /api/chat.

The Gemini API responds with AI-generated text, displayed in a model bubble.

A typing indicator is shown until the response is ready.

📌 Future Improvements

🌐 Multi-language support

📱 Mobile-first UI refinements

💾 Persistent chat history with local storage or database

🔌 Support for multiple AI providers
