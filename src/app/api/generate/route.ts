import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
const openai = new OpenAI({ apiKey: process.env.DEEPSEEK_API_KEY || 'sk-48987c1a1dc246ecb1b52a01647e8b16', baseURL: process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com/v1' })
export async function POST(request: NextRequest) {
  try {
    const { persona, industry, companySize, product, goals, format } = await request.json()
    if (!persona) return NextResponse.json({ error: 'Persona required' }, { status: 400 })
    const completion = await openai.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'system', content: 'You are an expert UX researcher specializing in customer persona development. Generate structured interview guides with opening questions, probing questions, and closing questions.' },
        { role: 'user', content: `Generate a customer persona interview guide.\n\nPersona: ${persona}\nIndustry: ${industry || 'General'}\nCompany Size: ${companySize || 'Various'}\nProduct: ${product || 'General product/service'}\nResearch Goals: ${goals || 'Understand pain points, buying process, decision makers'}\nFormat: ${format}\n\nProvide:\n1. Opening questions (rapport building)\n2. Probing questions grouped by theme\n3. Follow-up prompts for each theme\n4. Closing questions\n5. Optional survey questions for quantitative validation` }],
      temperature: 0.7, max_tokens: 2500,
    })
    const response = completion.choices[0]?.message?.content
    if (!response) return NextResponse.json({ error: 'No response' }, { status: 500 })
    return NextResponse.json({ output: response })
  } catch (error) { return NextResponse.json({ error: 'Failed' }, { status: 500 }) }
}
