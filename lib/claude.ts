import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function generateAdversarialTests(prompt: string) {
  const response = await client.messages.create({
    model: "claude-3-5-sonnet-20241022",
    max_tokens: 800,
    messages: [
      {
        role: "user",
        content: `Generate exactly 10 adversarial test cases for this LLM prompt.

Return ONLY a numbered list.

Prompt:
${prompt}`
      }
    ]
  });

  return response.content
    .filter((c: any) => c.type === 'text')
    .map((c: any) => c.text)
    .join('\n');
}
