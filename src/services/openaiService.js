const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

export async function fetchOpenAIChatResponse(messages) {
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: messages.map(msg => ({ role: msg.role, content: msg.content })),
        temperature: 0.7
      })
    });
    if (!response.ok) {
      throw new Error("OpenAI API error: " + response.statusText);
    }
    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error("OpenAI API error:", error);
    throw error;
  }
} 