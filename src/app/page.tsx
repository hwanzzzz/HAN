"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getTopRestaurants } from "@/data/restaurants";
import RestaurantCard from "@/components/RestaurantCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const topRestaurants = getTopRestaurants(6);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-5xl mx-auto px-4 py-24 sm:py-32 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            세월이 증명한
            <br />
            <span className="text-yellow-300">진짜 맛집</span>을 발견하세요
          </h1>
          <p className="text-lg sm:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            10년, 30년, 50년... 오랜 세월 한자리를 지켜온 맛집에는 이유가
            있습니다.
            <br />
            내 주변의 숨겨진 노포 맛집을 지금 찾아보세요.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-xl mx-auto">
            <div className="flex bg-white rounded-full shadow-xl overflow-hidden">
              <div className="flex items-center pl-5 text-gray-400">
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
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="동네 이름이나 주소를 입력하세요 (예: 마포구, 을지로)"
                className="flex-1 px-4 py-4 text-gray-800 text-base outline-none"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-primary-dark text-white px-8 py-4 font-semibold transition-colors cursor-pointer"
              >
                찾기
              </button>
            </div>
          </form>

          {/* Quick tags */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {["중구", "마포구", "종로구", "강남구", "서대문구"].map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setQuery(tag);
                  router.push(`/search?q=${encodeURIComponent(tag)}`);
                }}
                className="px-4 py-1.5 bg-white/20 hover:bg-white/30 rounded-full text-sm transition-colors cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-warm py-12">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-primary">
                120+
              </div>
              <div className="text-gray-600 mt-1 text-sm sm:text-base">
                최장 영업 연수
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-primary">
                50+
              </div>
              <div className="text-gray-600 mt-1 text-sm sm:text-base">
                등록된 노포
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-primary">
                30,000+
              </div>
              <div className="text-gray-600 mt-1 text-sm sm:text-base">
                누적 리뷰
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Restaurants */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              가장 오래 살아남은 맛집
            </h2>
            <p className="text-gray-500">
              수십 년의 세월을 버텨온 진짜 맛집들을 만나보세요
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            이렇게 이용하세요
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "주소 입력",
                desc: "현재 위치나 탐색하고 싶은 동네를 입력하세요",
                icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z",
              },
              {
                step: "2",
                title: "맛집 발견",
                desc: "오래 살아남은 숨은 노포 맛집들을 확인하세요",
                icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
              },
              {
                step: "3",
                title: "방문 & 리뷰",
                desc: "직접 방문하고 소중한 경험을 공유하세요",
                icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-7 h-7 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={item.icon}
                    />
                  </svg>
                </div>
                <div className="text-sm text-primary font-semibold mb-1">
                  STEP {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner - Monetization */}
      <section className="bg-gradient-to-r from-yellow-500 to-orange-500 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            우리 가게도 등록하고 싶으신가요?
          </h2>
          <p className="text-white/90 mb-6">
            10년 이상 영업한 자부심 있는 가게라면 무료로 등록하세요. 프리미엄
            노출로 더 많은 고객을 만나보세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button className="bg-white text-orange-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors cursor-pointer">
              무료 등록하기
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors cursor-pointer">
              프리미엄 플랜 보기
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
