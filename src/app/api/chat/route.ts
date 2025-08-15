import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { sessionId, message } = await request.json()

    if (!sessionId || !message) {
      return NextResponse.json(
        { error: 'sessionId와 message가 필요합니다' },
        { status: 400 }
      )
    }

    // 이전 대화 기록 조회
    const { data: chatHistory, error: historyError } = await supabase
      .from('chat_messages')
      .select('role, content')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true })

    if (historyError) {
      console.error('대화 기록 조회 오류:', historyError)
      return NextResponse.json(
        { error: '대화 기록을 불러올 수 없습니다' },
        { status: 500 }
      )
    }

    // OpenAI API 호출을 위한 메시지 배열 구성
    const messages = [
      {
        role: 'system' as const,
        content: '당신은 친근하고 도움이 되는 AI 어시스턴트입니다. 한국어로 대화해주세요.'
      },
      ...chatHistory.map(msg => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content
      })),
      {
        role: 'user' as const,
        content: message
      }
    ]

    // OpenAI API 호출
    const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages,
        max_tokens: 1000,
        temperature: 0.7,
      }),
    })

    if (!openaiResponse.ok) {
      const errorData = await openaiResponse.json()
      console.error('OpenAI API 오류:', errorData)
      return NextResponse.json(
        { error: 'AI 응답을 생성할 수 없습니다' },
        { status: 500 }
      )
    }

    const openaiData = await openaiResponse.json()
    const aiMessage = openaiData.choices[0].message.content

    // AI 응답을 데이터베이스에 저장
    const { error: saveError } = await supabase
      .from('chat_messages')
      .insert([
        {
          session_id: sessionId,
          role: 'assistant',
          content: aiMessage
        }
      ])

    if (saveError) {
      console.error('AI 응답 저장 오류:', saveError)
      return NextResponse.json(
        { error: 'AI 응답을 저장할 수 없습니다' },
        { status: 500 }
      )
    }

    return NextResponse.json({ message: aiMessage })

  } catch (error) {
    console.error('채팅 API 오류:', error)
    return NextResponse.json(
      { error: '서버 오류가 발생했습니다' },
      { status: 500 }
    )
  }
}
