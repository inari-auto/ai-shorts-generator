// app/api/generate/route.ts

import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { theme } = body;

    if (!theme) {
      return NextResponse.json(
        { error: "theme is required" },
        { status: 400 }
      );
    }

    const prompt = `
あなたはYouTubeショート動画の台本作家です。

テーマ:
${theme}

以下の形式で、日本語で短く分かりやすく出力してください。

{
  "hook": "最初の3秒で興味を引く文章",
  "script": "60秒以内のショート動画用台本",
  "CTA": "最後の行動喚起"
}
`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "あなたはバズるYouTubeショート動画のプロ脚本家です。",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.8,
    });
    
    const content = response.choices[0]?.message?.content;

    console.log(content);

    if (!content) {
      return NextResponse.json(
        { error: "No response from OpenAI" },
        { status: 500 }
      );
    }

    const result = JSON.parse(content);

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}