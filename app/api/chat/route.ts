import { openai } from "@ai-sdk/openai";
import { anthropic } from "@ai-sdk/anthropic";
import { streamText, tool } from "ai";
import { z } from "zod";

// Determine which provider to use based on environment variables
// AI Gateway is recommended (provides $5/month free usage) - see README for setup
function getModel() {
  // OpenAI (via direct API or AI Gateway)
  if (process.env.OPENAI_API_KEY) {
    return openai("gpt-4o-mini");
  }

  // Anthropic Claude
  if (process.env.ANTHROPIC_API_KEY) {
    return anthropic("claude-3-5-haiku-20241022");
  }

  throw new Error(
    "No API key found. Please set OPENAI_API_KEY or ANTHROPIC_API_KEY in your .env.local file. " +
      "For AI Gateway setup, see: https://ai-sdk.dev/gateway"
  );
}

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // Agentic tools that the bot can use
    const tools = {
      // Calculator tool for mathematical operations
      calculate: tool({
        description:
          "Perform mathematical calculations. Use this to add, subtract, multiply, divide, or compute other mathematical operations.",
        parameters: z.object({
          expression: z
            .string()
            .describe(
              'The mathematical expression to evaluate (e.g., "2 + 2", "10 * 5", "100 / 4")'
            ),
        }),
        execute: async ({ expression }) => {
          try {
            // Safe evaluation - only allows basic math operations
            const sanitized = expression.replace(/[^0-9+\-*/().\s]/g, "");
            const result = Function(`"use strict"; return (${sanitized})`)();
            return {
              result: result.toString(),
              expression: sanitized,
            };
          } catch (error) {
            return {
              error: "Invalid mathematical expression",
              expression,
            };
          }
        },
      }),

      // Get current date and time
      getCurrentTime: tool({
        description:
          "Get the current date and time. Use this when users ask about the current date, time, or what day it is.",
        parameters: z.object({
          timezone: z
            .string()
            .optional()
            .describe('Timezone (e.g., "America/New_York"), defaults to UTC'),
        }),
        execute: async ({ timezone }) => {
          const now = timezone
            ? new Date(
                new Date().toLocaleString("en-US", { timeZone: timezone })
              )
            : new Date();
          return {
            date: now.toLocaleDateString(),
            time: now.toLocaleTimeString(),
            iso: now.toISOString(),
            timezone: timezone || "UTC",
          };
        },
      }),

      // Weather simulation tool (agentic capability)
      getWeather: tool({
        description:
          "Get weather information for a location. Use this when users ask about weather conditions.",
        parameters: z.object({
          location: z
            .string()
            .describe(
              'The city or location name (e.g., "San Francisco", "New York")'
            ),
          unit: z
            .enum(["celsius", "fahrenheit"])
            .optional()
            .default("celsius")
            .describe("Temperature unit"),
        }),
        execute: async ({ location, unit }) => {
          // Simulated weather data - in a real app, you'd call a weather API
          const simulatedTemps: Record<
            string,
            { temp: number; condition: string }
          > = {
            "san francisco": { temp: 18, condition: "Partly cloudy" },
            "new york": { temp: 22, condition: "Sunny" },
            london: { temp: 15, condition: "Rainy" },
            tokyo: { temp: 25, condition: "Clear" },
          };

          const normalizedLocation = location.toLowerCase();
          const weather = simulatedTemps[normalizedLocation] || {
            temp: Math.floor(Math.random() * 30) + 10,
            condition: "Partly cloudy",
          };

          const temp =
            unit === "fahrenheit"
              ? Math.round((weather.temp * 9) / 5 + 32)
              : weather.temp;

          return {
            location,
            temperature: `${temp}°${unit === "fahrenheit" ? "F" : "C"}`,
            condition: weather.condition,
            humidity: "65%",
            windSpeed: "10 km/h",
          };
        },
      }),

      // Search tool (simulated)
      searchWeb: tool({
        description:
          "Search the web for information. Use this when users ask about current events, facts, or information that requires searching.",
        parameters: z.object({
          query: z.string().describe("The search query"),
        }),
        execute: async ({ query }) => {
          // Simulated search results - in a real app, you'd call a search API
          return {
            query,
            results: [
              {
                title: `Information about: ${query}`,
                snippet: `Here is some relevant information about ${query}. This is a simulated result. In a production app, this would connect to a real search API.`,
                url: `https://example.com/search?q=${encodeURIComponent(
                  query
                )}`,
              },
            ],
            note: "This is a simulated search. In production, connect to a real search API like Google Search API or Bing Search API.",
          };
        },
      }),
    };

    const result = await streamText({
      model: getModel(),
      messages,
      tools,
      maxSteps: 5, // Allow multi-step agentic reasoning
      system: `You are a helpful, friendly, and intelligent AI assistant with agentic capabilities. 
You can use tools to perform calculations, check the weather, search for information, and get the current time.
When a user asks something that requires tool use, automatically use the appropriate tool(s) to provide accurate information.
Be conversational, helpful, and provide clear explanations of what you're doing when using tools.`,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error("Error in chat route:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
