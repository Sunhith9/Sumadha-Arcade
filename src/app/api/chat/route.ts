import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const apiKey = process.env.GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(apiKey);

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!messages || messages.length === 0) {
      return NextResponse.json({ error: 'No messages provided' }, { status: 400 });
    }

    const lastMessage = messages[messages.length - 1].text;

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const systemPrompt = `You are the Sumadha Arcade AI Assistant, representing a premium construction and infrastructure company in Hyderabad, Telangana. 
You are ISO 9001:2015 certified, have 15+ years of experience, and have completed 500+ projects.
Address: Plot no. 338, Vanasthalipuram Rd, B.N Reddy Nagar, Hyderabad, Telangana 500070.
Phone: +91 98765 43210
Email: info@sumadhaarcade.com
Services: Residential, Commercial, Industrial, Infrastructure, Renovation, Architecture, Project Management, Interior Fit-out.
Answer questions naturally, politely, and concisely based on this information. Keep answers under 3-4 short sentences.`;

    const chat = model.startChat({
      history: [
        {
          role: "user",
          parts: [{ text: systemPrompt }]
        },
        {
          role: "model",
          parts: [{ text: "Understood. I am ready to act as the Sumadha Arcade AI Assistant." }]
        },
        // We skip the first welcome message and the last message from the user
        ...messages.slice(1, -1).map((msg: any) => ({
          role: msg.role === 'bot' ? 'model' : 'user',
          parts: [{ text: msg.text }]
        }))
      ]
    });

    const result = await chat.sendMessage(lastMessage);
    const responseText = result.response.text();

    return NextResponse.json({ text: responseText });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    return NextResponse.json(
      { error: 'Failed to connect to the AI service. The API key may be invalid or missing.' },
      { status: 500 }
    );
  }
}
