-- chat_messages 테이블 생성
CREATE TABLE chat_messages (
  id BIGSERIAL PRIMARY KEY,
  session_id UUID NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- session_id에 대한 인덱스 생성 (성능 향상)
CREATE INDEX idx_chat_messages_session_id ON chat_messages(session_id);

-- created_at에 대한 인덱스 생성 (정렬 성능 향상)
CREATE INDEX idx_chat_messages_created_at ON chat_messages(created_at);

-- RLS (Row Level Security) 비활성화 (서버사이드에서 처리하므로)
ALTER TABLE chat_messages DISABLE ROW LEVEL SECURITY;

-- 익명 사용자에게 모든 권한 부여 (서버사이드에서 처리하므로)
GRANT ALL ON chat_messages TO anon;
GRANT ALL ON chat_messages TO authenticated;
GRANT USAGE, SELECT ON SEQUENCE chat_messages_id_seq TO anon;
GRANT USAGE, SELECT ON SEQUENCE chat_messages_id_seq TO authenticated;
