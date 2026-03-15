"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
      setQuery("");
    }
  };

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🏪</span>
          <span className="text-xl font-bold text-gray-900">오래가게</span>
        </Link>

        <nav className="hidden sm:flex items-center gap-6 text-sm text-gray-600">
          <Link href="/" className="hover:text-primary transition-colors">
            홈
          </Link>
          <Link
            href="/search?q=서울"
            className="hover:text-primary transition-colors"
          >
            맛집 탐색
          </Link>
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </nav>
      </div>

      {/* Search overlay */}
      {searchOpen && (
        <div className="absolute top-16 left-0 right-0 bg-white border-b border-gray-200 shadow-lg p-4">
          <form
            onSubmit={handleSearch}
            className="max-w-xl mx-auto flex gap-2"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="동네 이름이나 주소를 입력하세요"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg outline-none focus:border-primary"
              autoFocus
            />
            <button
              type="submit"
              className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-dark transition-colors cursor-pointer"
            >
              검색
            </button>
          </form>
        </div>
      )}
    </header>
  );
}
