import { OpenAI } from "openai";
const client = new OpenAI();
export async function handler(req: any) {
  const userMessage = req.body.message;
  return client.chat.completions.create({
    model: "gpt-4o",
    messages: [{ role: "user", content: userMessage }],
  });
}
