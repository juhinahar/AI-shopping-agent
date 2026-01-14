import { NextRequest, NextResponse } from 'next/server';
import { phoneAgent } from '@/lib/ai-agent';

export async function POST(request: NextRequest) {
  try {
    const { message, messageHistory } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required and must be a string' },
        { status: 400 }
      );
    }

    const response = await phoneAgent.processQuery(message, messageHistory || []);

    return NextResponse.json(response);
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
