# Mini ChatGPT (Vite + React + Axios)

Simple chat UI that talks to an OpenAI-compatible Chat Completions API using axios.

## Requirements
- Node.js 18+

## Setup
1. Create an env file by copying the example and filling values:
   ```bash
   cp .env.example .env
   ```
   Then set:
   - `VITE_BACKEND_URL` = your backend origin (e.g. `http://localhost:3000`)
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

## Usage
1. Run your backend which exposes `POST /api/chat`.
2. In this frontend, type a prompt and press Enter or click Send.
   - The frontend sends `{ messages: input text string }` to `POST ${VITE_BACKEND_URL}/api/chat`.
   - Expect the backend to return `{ content: string }`.
   - Your backend should handle Gemini (provider auth, model selection, etc.).

## Development
This project was developed using **Cursor**, an AI-powered code editor that enhances the development experience with intelligent code completion and assistance.

## Notes
- The app calls `POST {BASE_URL}/chat/completions` with the provided `model` and messages.
- It stores no secrets; your API key is held in memory only.
- If using a non-OpenAI provider, ensure it supports the Chat Completions format.
