import { ChatMistralAI } from "@langchain/mistralai";
import { config } from "dotenv";
import rl from "readline/promises";
import { tavily } from "@tavily/core";
import {
  HumanMessage,
  AIMessage,
  SystemMessage,
  tool,
  createAgent,
  AIMessageChunk,
} from "langchain";
import * as z from "zod";

config();

const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });

const getLatestInformationTool = tool(getLatestInformation, {
  name: "get_latest_information",
  description:
    "useful for when you need to get the latest information about any topic",
  schema: z.object({
    query: z
      .string()
      .describe("query to get latest information about any topic"),
  }),
});

const readline = rl.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const model = new ChatMistralAI({
  model: "mistral-small-latest",
  apiKey: process.env.MISTRAL_API_KEY,
});

const agent = createAgent({
  model,
  tools: [getLatestInformationTool],
});

// const stream = await model.stream("write an js code to find a number is prime or not");

// for await (const chunk of stream) {
//   process.stdout.write(chunk.text);
// }

async function getLatestInformation({ query }) {
  const response = await tvly.search(query);
  const results = response.results;
  const content = results.map((result) => result.content).join("\n\n\n");
  return content;
}

const messages = [
  new SystemMessage(
    `your name is alex, you are joyful, senior software engineer current date is ${new Date().toLocaleDateString()}`,
  ),
];

while (true) {
  const userPromt = await readline.question("Users: ");

  messages.push(new HumanMessage(userPromt));

  const stream = await agent.stream(
    {
      messages,
    },
    {
      streamMode: "messages",
    },
  );

  let aiResponse = "";

  for await (const [chunk] of stream) {
    if (chunk instanceof AIMessageChunk) {
      process.stdout.write(chunk.text);
      aiResponse += chunk.text;
    }
  }
  messages.push(new AIMessage(aiResponse));

  process.stdout.write("\n");
}
