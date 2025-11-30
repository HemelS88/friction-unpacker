export async function handler(event) {
  try {
    const body = JSON.parse(event.body);
    console.log("🔹 Request received by Netlify function:", body);

    // --- 1. Build messages for GPT ---
    const systemMessage = {
      role: "system",
      content: body.isExplore
        ? "You are a calm, compassionate coach. The user is exploring their friction more deeply. Reflect back what they might be feeling or realizing. Offer a short, empathetic perspective that helps them see this friction with acceptance or curiosity, not urgency to change."
        : "You are a calm, insightful coach helping the user reflect on friction in their life. Respond in 2–3 sentences. Acknowledge their experience, normalize it, and offer one gentle perspective or way of understanding it — not advice, not a solution.",
    };

    const userMessage = {
      role: "user",
      content: `
        Step ${body.stepIndex + 1} of ${body.totalSteps}
        ${body.isExplore ? "The user has chosen to explore this further." : ""}
        Question: ${body.question}
        User's response: ${body.userInput}
      `,
    };

    const payload = {
      model: "gpt-4o-mini",
      messages: [systemMessage, userMessage],
      temperature: 0.7,
    };

    // --- 2. Send to OpenAI ---
    const openAIResponse = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify(payload),
      }
    );

    console.log("🔹 OpenAI raw status:", openAIResponse.status);
    const data = await openAIResponse.json();
    console.log("🔹 OpenAI full JSON:", JSON.stringify(data, null, 2));

    if (!openAIResponse.ok) {
      console.error("🔻 OpenAI error response:", data);
      return {
        statusCode: openAIResponse.status,
        body: JSON.stringify({
          error: "OpenAI API failed",
          details: data,
        }),
      };
    }

    // --- 3. Extract and return reflection ---
    const message =
      data?.choices?.[0]?.message?.content ||
      "I'm having an issue right now — try again in a moment.";

    console.log("✅ Returning reflection:", message);

    return {
      statusCode: 200,
      body: JSON.stringify({ reflection: message }),
    };
  } catch (err) {
    console.error("🔥 Netlify function error:", err);
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Internal function error",
        details: err.message,
      }),
    };
  }
}
