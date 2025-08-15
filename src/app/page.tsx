'use client'

import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          AI 챗봇
        </h1>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          AI와 자유롭게 대화해보세요. 별도의 로그인 없이 즉시 시작할 수 있습니다.
        </p>
        <Link 
          href="/chat"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg shadow-lg transition-colors duration-200 text-lg"
        >
          채팅 시작
        </Link>
      </div>
    </main>
  )
}
