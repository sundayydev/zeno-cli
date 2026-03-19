const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama-3.3-70b-versatile';

function getApiKey() {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey || apiKey === 'your_api_key_here') {
    throw new Error(
      'Chưa cấu hình GROQ_API_KEY.\n' +
        '  → Mở file .env trong thư mục dự án và thay thế bằng API key thật.\n' +
        '  → Lấy key miễn phí tại: https://console.groq.com/keys'
    );
  }
  return apiKey;
}

function buildPrompt(websites, query) {
  const websiteData =
    websites.length > 0
      ? JSON.stringify(websites, null, 2)
      : '[] (Danh sách trống — chưa có website nào được lưu)';

  return `Bạn là trợ lý tìm kiếm website thông minh. Nhiệm vụ của bạn là phân tích danh sách website cá nhân và tìm ra kết quả phù hợp nhất.

Đây là danh sách website cá nhân của tôi:
${websiteData}

Tôi đang tìm kiếm: "${query}"

Hãy thực hiện:
1. Tìm trong danh sách cá nhân các website phù hợp với yêu cầu (dựa trên tên, URL, danh mục, mô tả). Sắp xếp theo độ phù hợp giảm dần.
2. Gợi ý thêm 3 website công cộng phổ biến có tính năng tương tự để tham khảo.

Trả về KẾT QUẢ DƯỚI DẠNG JSON THUẦN (không markdown, không code block) theo format:
{
  "matched": [
    {
      "id": <number>,
      "name": "<tên>",
      "url": "<url>",
      "reason": "<lý do phù hợp — 1 câu ngắn>"
    }
  ],
  "suggestions": [
    {
      "name": "<tên website>",
      "url": "<url>",
      "description": "<mô tả ngắn — 1 câu>"
    }
  ],
  "summary": "<tóm tắt kết quả tìm kiếm — 1-2 câu>"
}

Quy tắc:
- "matched": Nếu không có website nào phù hợp, trả mảng rỗng [].
- "suggestions": Luôn trả đúng 3 gợi ý công cộng.
- Chỉ trả về JSON thuần, KHÔNG bao bọc trong \`\`\`json hay bất kỳ markdown nào.`;
}

function parseAIResponse(text) {
  let cleaned = text.trim();

  if (cleaned.startsWith('```')) {
    cleaned = cleaned
      .replace(/^```(?:json)?\s*\n?/, '')
      .replace(/\n?```\s*$/, '');
  }

  try {
    const result = JSON.parse(cleaned);

    if (!result.matched || !Array.isArray(result.matched)) {
      result.matched = [];
    }
    if (!result.suggestions || !Array.isArray(result.suggestions)) {
      result.suggestions = [];
    }
    if (!result.summary) {
      result.summary = '';
    }

    return result;
  } catch {
    throw new Error(
      'Không thể phân tích kết quả từ AI. Vui lòng thử lại.'
    );
  }
}

export async function searchWithAI(websites, query) {
  const apiKey = getApiKey();
  const prompt = buildPrompt(websites, query);

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: 'system',
            content:
              'Bạn là trợ lý tìm kiếm website. Luôn trả về kết quả dưới dạng JSON thuần túy, không có markdown.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 2048,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const status = response.status;

      if (status === 401) {
        throw new Error(
          'API key không hợp lệ. Kiểm tra lại GROQ_API_KEY trong file .env'
        );
      }
      if (status === 429) {
        throw new Error(
          'Đã vượt quá giới hạn request. Vui lòng đợi vài giây rồi thử lại.'
        );
      }

      throw new Error(
        errorData.error?.message ||
          `API lỗi (HTTP ${status}). Vui lòng thử lại.`
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error('AI không trả về nội dung. Vui lòng thử lại.');
    }

    return parseAIResponse(content);
  } catch (error) {
    if (
      error.cause?.code === 'ENOTFOUND' ||
      error.cause?.code === 'ECONNREFUSED'
    ) {
      throw new Error(
        'Không có kết nối mạng. Vui lòng kiểm tra internet và thử lại.'
      );
    }
    throw error;
  }
}
