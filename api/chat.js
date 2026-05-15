// 환경 변수에서 API 키를 가져옵니다. 
// (사용하시는 빌드 환경에 따라 import.meta.env.VITE_GROQ_KEY 등으로 수정이 필요할 수 있습니다.)
const API_KEY = process.env.GROQ_key || 'YOUR_FALLBACK_KEY'; 
const API_URL = 'https://api.groq.com/openai/v1/chat/completions'; // Groq API 엔드포인트

export async function fetchAIResponse(message) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "llama3-8b-8192", // Groq에서 지원하는 모델명
                messages: [
                    {
                        role: "system",
                        content: "당신은 친절하고 유능한 AI 비서입니다."
                    },
                    {
                        role: "user",
                        content: message
                    }
                ],
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'API 호출 실패');
        }

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('Groq API Error:', error);
        return "죄송합니다. 응답을 가져오는 중 오류가 발생했습니다: " + error.message;
    }
}
