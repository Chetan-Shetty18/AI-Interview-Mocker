import { GoogleGenAI } from "@google/genai";

export async function chatSession(inputText) {
  const ai = new GoogleGenAI({
    apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY,
  });

  const tools = [
    {
      googleSearch: {},
    },
  ];

  const config = {
    thinkingConfig: {
      thinkingBudget: -1,   
    },
    tools,
    systemInstruction: [
      {
        text: `Job Position: Full Stack Developer, Job Description: React, Nodejs, Mysql, Years of Experience:6
Depends on this information please give me 5 interview questions with answered in json format, give question and answer as field in JSON`,
      },
    ],
  };

  const model = "gemini-flash-latest";

  const contents = [
    {
      role: "user",
      parts: [
        {
          text: inputText,  
        },
      ],
    },
  ];

  const response = await ai.models.generateContentStream({
    model,
    config,
    contents,
  });

  let finalText = "";
  for await (const chunk of response) {
    finalText += chunk.text;
  }

  return finalText;   
}
