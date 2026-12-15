# LOKALE Gemini AI Chatbot

The floating LOKALE chatbot uses Google's Gemini API through a Node.js backend. The API key stays on the server and is never included in browser JavaScript.

## Requirements

- Node.js 20 or newer
- A Gemini API key from Google AI Studio: https://aistudio.google.com/apikey
- Your original website files, including `style.css` and any images/assets referenced by the HTML

## Setup on Windows

1. Extract this ZIP into your website project folder, replacing the included `index.html` and `script.js` with these updated versions. Keep your existing `style.css`, image folders, and any other website files in the same project.
2. Install Node.js 20+ if it is not already installed: https://nodejs.org/
3. Open PowerShell or the VS Code terminal in this folder.
4. Install dependencies:

   ```powershell
   npm install
   ```

5. Create your local environment file:

   ```powershell
   Copy-Item .env.example .env
   ```

6. Open `.env` and replace `your_gemini_api_key_here` with your key from https://aistudio.google.com/apikey. Keep this key private. Do not paste it into `script.js` or upload `.env` to GitHub.
7. Start the website and API server:

   ```powershell
   npm start
   ```

8. Open http://localhost:3000 in your browser. Do **not** open `index.html` directly as a `file://` URL, and do not use Live Server by itself: the chatbot needs the Node backend at `/api/chat`.

## How it works

- Browser chatbot: `index.html` + `script.js`
- Backend endpoint: `POST /api/chat`
- The backend calls Google's Gemini API using `@google/genai` and `GEMINI_API_KEY`
- Default model: `gemini-2.5-flash` (can be changed with `GEMINI_MODEL`)
- The assistant is instructed to answer using the included LOKALE business facts and not invent order details or policies
- Basic request rate limiting is enabled

## Troubleshooting

- **AI not configured:** confirm `.env` exists, the key is correct, then stop and restart `npm start`.
- **Invalid API key/model:** check `GEMINI_API_KEY` and `GEMINI_MODEL` in `.env`.
- **Quota/rate-limit error:** check usage and limits in Google AI Studio.
- **Page opens but chatbot cannot connect:** use http://localhost:3000, not `file://` and not the Live Server port.
- **Missing images or styles:** copy the updated files into your complete existing website project. This ZIP does not replace your existing `style.css` or asset folders.

For production, deploy the Node server to a server host and set `GEMINI_API_KEY` in that host's environment settings. Do not expose the API key in client-side code.
