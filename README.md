# AI 챗봇 서비스

간단한 웹 기반 실시간 AI 챗봇 서비스입니다. 별도의 로그인이나 회원가입 절차 없이 누구나 즉시 AI와 대화를 시작할 수 있는 단일 세션(Single-Session) 채팅 기능을 제공합니다.

## 주요 기능

- 🚀 **즉시 시작**: 별도 로그인 없이 바로 대화 시작
- 💬 **실시간 채팅**: OpenAI GPT-4o-mini 모델을 활용한 자연스러운 대화
- 🔒 **프라이버시 보장**: 세션 종료 시 모든 대화 내용 자동 삭제
- 📱 **모바일 우선**: 반응형 디자인으로 모든 기기에서 최적화된 경험
- ⚡ **빠른 응답**: 실시간 AI 응답과 로딩 인디케이터

## 기술 스택

- **프론트엔드**: Next.js 14, React, TypeScript, Tailwind CSS
- **백엔드**: Next.js API Routes
- **데이터베이스**: Supabase (PostgreSQL)
- **AI API**: OpenAI GPT-4o-mini
- **배포**: Vercel

## 설치 및 실행

### 1. 저장소 클론
```bash
git clone <repository-url>
cd ai-chatbot
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 환경 변수 설정
`.env.local` 파일을 생성하고 다음 변수들을 설정하세요:

```env
# Supabase 설정
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# OpenAI API 키
OPENAI_API_KEY=your_openai_api_key_here
```

### 4. Supabase 데이터베이스 설정

1. [Supabase](https://supabase.com)에서 새 프로젝트를 생성하세요.
2. SQL Editor에서 `supabase-schema.sql` 파일의 내용을 실행하세요.
3. 프로젝트 설정에서 URL과 anon key를 복사하여 환경 변수에 설정하세요.

### 5. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 배포

### Vercel 배포

1. GitHub에 코드를 푸시하세요.
2. [Vercel](https://vercel.com)에서 새 프로젝트를 생성하고 GitHub 저장소를 연결하세요.
3. 환경 변수를 Vercel 프로젝트 설정에 추가하세요:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `OPENAI_API_KEY`

## 사용자 흐름

1. **메인 화면**: 사용자가 서비스에 접속하면 "채팅 시작" 버튼이 표시됩니다.
2. **채팅 시작**: 버튼 클릭 시 고유한 세션 ID가 생성되고 채팅 화면으로 이동합니다.
3. **대화**: 사용자는 메시지를 입력하고 AI의 응답을 받습니다.
4. **세션 종료**: "채팅 종료" 버튼 클릭 또는 브라우저 종료 시 모든 대화 데이터가 삭제됩니다.

## 데이터베이스 스키마

### chat_messages 테이블

| 컬럼 | 타입 | 설명 |
|------|------|------|
| id | BIGSERIAL | 기본 키 (자동 증가) |
| session_id | UUID | 대화 세션을 구분하는 고유 ID |
| role | TEXT | 메시지 역할 ('user' 또는 'assistant') |
| content | TEXT | 메시지 내용 |
| created_at | TIMESTAMP | 생성 시간 (기본값: now()) |

## API 엔드포인트

### POST /api/chat
AI 응답을 생성하는 엔드포인트

**요청 본문:**
```json
{
  "sessionId": "uuid-string",
  "message": "사용자 메시지"
}
```

**응답:**
```json
{
  "message": "AI 응답 메시지"
}
```

### POST /api/delete-session
세션 데이터를 삭제하는 엔드포인트

**요청 본문:**
```json
{
  "sessionId": "uuid-string"
}
```

**응답:**
```json
{
  "success": true
}
```

## 라이선스

MIT License

## 기여

이슈나 풀 리퀘스트를 통해 기여해주세요.
