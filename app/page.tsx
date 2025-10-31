'use client';

import { Chatbot } from '@/components/ai-elements/chatbot';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="w-full max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI Agentic Chatbot
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Built with Next.js, AI SDK, and AI Elements
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-500 mt-2">
            Try asking: "What's 25 * 4 + 10?", "What's the weather in San Francisco?", 
            "What time is it?", or "Search for information about AI"
          </p>
        </div>
        
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700">
          <Chatbot />
        </div>
      </div>
    </main>
  );
}

