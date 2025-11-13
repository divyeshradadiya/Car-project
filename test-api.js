import axios from 'axios';

const API_KEY = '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';

async function testAPI() {
  try {
    console.log('Testing OpenRouter API key validity...');

    // Test with a simple free model
    const response = await axios.post(
      'https://openrouter.io/api/v1/chat/completions',
      {
        model: 'meta-llama/llama-3.2-3b-instruct:free',
        messages: [
          {
            role: 'user',
            content: 'Say hello',
          },
        ],
        temperature: 0.3,
        max_tokens: 50,
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
        timeout: 30000,
      }
    );

    console.log('✅ API connection successful!');
    console.log('Response:', response.data.choices[0]?.message?.content);

  } catch (error) {
    console.error('❌ API test failed:');
    if (axios.isAxiosError(error)) {
      if (error.response) {
        console.error(`Status: ${error.response.status}`);
        console.error('Response data:', error.response.data);
        if (error.response.status === 401) {
          console.error('🔑 API key is invalid or expired');
        } else if (error.response.status === 402) {
          console.error('� Insufficient credits or payment required');
        } else if (error.response.status === 429) {
          console.error('⏱️ Rate limit exceeded');
        }
      } else if (error.request) {
        console.error('🌐 Network error - check internet connection');
      } else {
        console.error('⚙️ Request setup error:', error.message);
      }
    } else {
      console.error('❓ Unknown error:', error);
    }
  }
}

testAPI();