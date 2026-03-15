import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-4 mt-auto">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🏪</span>
              <span className="text-lg font-bold text-white">오래가게</span>
            </div>
            <p className="text-sm leading-relaxed">
              세월이 증명한 진짜 맛집을 발견하세요.
              <br />
              오래된 맛집에는 이유가 있습니다.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">서비스</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/search?q=서울" className="hover:text-white transition-colors">
                  맛집 탐색
                </Link>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">
                  가게 등록
                </span>
              </li>
              <li>
                <span className="hover:text-white transition-colors cursor-pointer">
                  프리미엄 플랜
                </span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">문의</h4>
            <ul className="space-y-2 text-sm">
              <li>이메일: contact@oraegagae.kr</li>
              <li>카카오톡: @오래가게</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-sm text-center">
          &copy; 2026 오래가게. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
