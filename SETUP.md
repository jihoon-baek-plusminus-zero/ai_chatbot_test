# AI 챗봇 서비스 설정 가이드

## 1. 환경 변수 설정

`.env.local` 파일을 열고 다음 내용을 추가하세요:

```env
# Supabase 설정 (아래 값들을 실제 Supabase 프로젝트 값으로 교체하세요)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# OpenAI API 키 (실제 API 키로 교체하세요)
# https://platform.openai.com/api-keys 에서 API 키를 발급받아 설정하세요
OPENAI_API_KEY=your_openai_api_key_here
```

## 2. Supabase 프로젝트 설정

### 2.1 Supabase 프로젝트 생성
1. [Supabase](https://supabase.com)에 가입하고 새 프로젝트를 생성하세요.
2. 프로젝트가 생성되면 Settings > API에서 다음 정보를 확인하세요:
   - Project URL (예: `https://your-project-id.supabase.co`)
   - anon public key

### 2.2 데이터베이스 스키마 설정
1. Supabase 대시보드에서 SQL Editor로 이동하세요.
2. `supabase-schema.sql` 파일의 내용을 복사하여 SQL Editor에 붙여넣고 실행하세요.

### 2.3 환경 변수 업데이트
위에서 확인한 Supabase URL과 anon key를 `.env.local` 파일에 설정하세요.

## 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 4. Vercel 배포 설정

### 4.1 GitHub에 코드 푸시
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 4.2 Vercel 프로젝트 생성
1. [Vercel](https://vercel.com)에서 새 프로젝트를 생성하세요.
2. GitHub 저장소를 연결하세요.
3. 프로젝트 설정에서 다음 환경 변수를 추가하세요:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `OPENAI_API_KEY`

## 5. 테스트

1. 메인 화면에서 "채팅 시작" 버튼을 클릭하세요.
2. 채팅 화면에서 메시지를 입력하고 AI 응답을 확인하세요.
3. "채팅 종료" 버튼을 클릭하여 세션 종료를 테스트하세요.

## 문제 해결

### OpenAI API 오류
- API 키가 올바르게 설정되었는지 확인하세요.
- API 키에 충분한 크레딧이 있는지 확인하세요.

### Supabase 연결 오류
- URL과 anon key가 올바르게 설정되었는지 확인하세요.
- 데이터베이스 스키마가 올바르게 생성되었는지 확인하세요.

### 빌드 오류
- 모든 의존성이 설치되었는지 확인하세요: `npm install`
- TypeScript 오류가 있는지 확인하세요: `npm run build`
