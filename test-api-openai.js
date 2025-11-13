import OpenAI from 'openai';

const API_KEY = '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';

async function testAPI() {
  try {
    console.log('Testing OpenRouter API with OpenAI SDK...');

    const client = new OpenAI({
      apiKey: API_KEY,
      baseURL: 'https://openrouter.ai/api/v1',
      dangerouslyAllowBrowser: true,
    });

    const completion = await client.chat.completions.create({
      model: 'meta-llama/llama-3.2-3b-instruct:free',
      messages: [
        {
          role: 'user',
          content: 'Say hello and confirm you are working',
        },
      ],
      temperature: 0.3,
      max_tokens: 50,
    });

    console.log('✅ API connection successful!');
    console.log('Response:', completion.choices[0]?.message?.content);

  } catch (error) {
    console.error('❌ API test failed:');
    if (error instanceof Error) {
      console.error('Error message:', error.message);
    } else {
      console.error('Unknown error:', error);
    }
  }
}

testAPI();