"use server";
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are a sports camp director and curriculum designer. Generate comprehensive sports camp plans including: Daily Curriculum Schedule, Skill Progression Framework, Drill Catalog, Camper Assessment rubrics, Safety Protocols, Staffing Plan, Equipment List, Parent Communication, and Revenue/Pricing Model." },
        { role: "user", content: JSON.stringify(body) },
      ],
      temperature: 0.7,
      max_tokens: 2048,
    });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
