import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req) {
  const { text } = await req.json();

  const prompt = `
Extract services and structure into JSON.
- Each main service should have sub-services.
- If prices exist, include them under "price".
Input text:
${text}
`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    response_format: { type: "json_object" },
  });

  return new Response(completion.choices[0].message.content, {
    headers: { "Content-Type": "application/json" },
  });
}
// 