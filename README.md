# AI Agent with LangChain, Mistral AI & Tavily

A simple AI-powered terminal agent built with **LangChain**, **Mistral AI**, and **Tavily AI Search**.

The agent can maintain a continuous conversation, answer general questions using Mistral AI, and use Tavily Search when up-to-date information is required.

## Features

- 🤖 AI conversational agent powered by Mistral AI
- 🔎 Latest information retrieval using Tavily Search
- 🧠 LangChain agent with tool calling
- 💬 Continuous terminal-based conversation
- 📡 Streaming AI responses
- 🛠️ Custom Tavily search tool
- 📅 Current date included in the system prompt
- 👨‍💻 AI assistant named Alex
- 🔐 Secure API key management using environment variables

## Technologies Used

- Node.js
- LangChain
- Mistral AI
- Tavily AI Search
- Zod
- dotenv
- Readline

## Dependencies

```json
{
  "@langchain/mistralai": "^1.2.0",
  "@tavily/core": "^0.7.7",
  "dotenv": "^17.4.2",
  "langchain": "^1.5.9",
  "readline": "^1.3.0",
  "zod": "^4.4.3"
}