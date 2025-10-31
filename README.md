# AI Agentic Chatbot

A Next.js chatbot application connected to a FastAPI backend, featuring agentic capabilities.

## Features

- 🤖 **Agentic AI Assistant** - The bot can use tools to perform tasks automatically
- 🧮 **Calculator Tool** - Perform mathematical calculations
- 🌤️ **Weather Tool** - Get weather information (simulated for demo)
- 🔍 **Search Tool** - Search for information (simulated for demo)
- 🕐 **Time Tool** - Get current date and time
- 💬 **Real-time Chat** - Interactive chat interface
- 🎨 **Modern UI** - Built with Tailwind CSS and shadcn/ui components

## Prerequisites

- Node.js 18 or later
- npm or yarn
- **FastAPI Backend** - The backend should be running in a separate repository (default: `http://localhost:8000`)

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp env.local.example .env.local
   ```
   
   Then edit `.env.local` and configure your FastAPI backend URL:
   ```
   NEXT_PUBLIC_FASTAPI_URL=http://localhost:8000
   ```
   
   **Note:** If your FastAPI backend is running on a different host/port, update this URL accordingly.

3. **Start your FastAPI backend:**
   Make sure your FastAPI backend is running in a separate repository/terminal. The frontend expects it to be available at the URL specified in `.env.local`.

4. **Run the Next.js development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Agentic Capabilities

The chatbot includes several agentic tools that it can use automatically:

- **Calculate**: Performs mathematical operations
- **Get Weather**: Retrieves weather information for locations
- **Get Current Time**: Returns current date and time
- **Search Web**: Searches for information (simulated)

The bot will automatically choose and use these tools when appropriate, demonstrating true agentic behavior.

## Try It Out

Ask the bot things like:
- "What's 25 * 4 + 10?"
- "What's the weather in San Francisco?"
- "What time is it?"
- "Search for information about AI"

## FastAPI Backend Connection

This frontend connects to a FastAPI backend. The backend should provide:

- **POST /api/chat** - Main chat endpoint that accepts:
  ```json
  {
    "messages": [
      {"role": "user", "content": "message text"}
    ]
  }
  ```
  
- **Response format:**
  ```json
  {
    "content": "response text",
    "tools_used": ["tool1", "tool2"]  // optional
  }
  ```

The frontend will automatically connect to the FastAPI backend using the `NEXT_PUBLIC_FASTAPI_URL` environment variable.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **FastAPI Backend** - Separate backend API (not included in this repo)
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety
- **shadcn/ui** - UI components

## Project Structure

```
.
├── app/
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main chat page
├── components/
│   └── ai-elements/
│       └── chatbot.tsx       # Chatbot component
├── hooks/
│   └── useFastAPIChat.ts     # Hook to connect to FastAPI backend
├── lib/
│   └── utils.ts              # Utility functions
└── package.json
```

## License

MIT