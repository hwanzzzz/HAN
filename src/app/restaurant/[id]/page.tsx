"use client";

import { use } from "react";
import Link from "next/link";
import { getRestaurantById } from "@/data/restaurants";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RestaurantDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const restaurant = getRestaurantById(id);

  if (!restaurant) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <span className="text-6xl block mb-4">😢</span>
            <h1 className="text-2xl font-bold text-gray-700 mb-2">
              맛집을 찾을 수 없습니다
            </h1>
            <Link href="/" className="text-primary hover:underline">
              홈으로 돌아가기
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const getBadgeColor = (years: number) => {
    if (years >= 80) return "bg-red-100 text-red-700";
    if (years >= 50) return "bg-orange-100 text-orange-700";
    if (years >= 30) return "bg-yellow-100 text-yellow-700";
    return "bg-green-100 text-green-700";
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-gray-50">
        {/* Hero image section */}
        <div className="h-64 sm:h-80 bg-gradient-to-br from-orange-100 to-yellow-50 flex items-center justify-center">
          <span className="text-8xl">
            {restaurant.category === "냉면"
              ? "🍜"
              : restaurant.category === "설렁탕" ||
                restaurant.category === "설농탕"
              ? "🥘"
              : restaurant.category === "감자탕"
              ? "🍲"
              : restaurant.category === "곰탕"
              ? "🥣"
              : restaurant.category === "불고기"
              ? "🥩"
              : restaurant.category === "갈비"
              ? "🍖"
              : restaurant.category === "콩국수"
              ? "🍜"
              : restaurant.category === "밀면"
              ? "🍝"
              : "🍽️"}
          </span>
        </div>

        <div className="max-w-3xl mx-auto px-4 -mt-8">
          {/* Main info card */}
          <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 mb-6">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-1">
                  {restaurant.name}
                </h1>
                <p className="text-gray-500">
                  {restaurant.category} · {restaurant.district}
                </p>
              </div>
              <span
                className={`text-sm font-bold px-3 py-1.5 rounded-full ${getBadgeColor(
                  restaurant.yearsOpen
                )}`}
              >
                {restaurant.yearsOpen}년 전통
              </span>
            </div>

            <div className="flex items-center gap-4 mb-6 text-sm">
              <div className="flex items-center gap-1">
                <span className="text-yellow-500">★</span>
                <span className="font-semibold">{restaurant.rating}</span>
                <span className="text-gray-400">
                  ({restaurant.reviewCount.toLocaleString()}개 리뷰)
                </span>
              </div>
              <span className="text-gray-300">|</span>
              <span className="text-gray-600">{restaurant.priceRange}</span>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              {restaurant.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {restaurant.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Detail info */}
            <div className="border-t border-gray-100 pt-6 space-y-4">
              <div className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-gray-400 mt-0.5 shrink-0"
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
                <div>
                  <div className="text-sm text-gray-500">주소</div>
                  <div className="text-gray-800">{restaurant.address}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-gray-400 mt-0.5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div>
                  <div className="text-sm text-gray-500">영업시간</div>
                  <div className="text-gray-800">{restaurant.openHours}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-gray-400 mt-0.5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <div>
                  <div className="text-sm text-gray-500">전화</div>
                  <div className="text-gray-800">{restaurant.phone}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-gray-400 mt-0.5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                  />
                </svg>
                <div>
                  <div className="text-sm text-gray-500">대표 메뉴</div>
                  <div className="text-gray-800">{restaurant.signature}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-gray-400 mt-0.5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <div>
                  <div className="text-sm text-gray-500">개업연도</div>
                  <div className="text-gray-800">
                    {restaurant.yearEstablished}년 ({restaurant.yearsOpen}년째
                    영업중)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ad banner */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-6 mb-6 text-center">
            <span className="text-xs text-blue-500 font-semibold">AD</span>
            <h3 className="text-lg font-bold text-gray-800 mt-1 mb-2">
              이 맛집 근처 숙소를 찾고 계신가요?
            </h3>
            <p className="text-gray-600 text-sm mb-3">
              {restaurant.district} 인기 숙소를 특별 할인가로 예약하세요
            </p>
            <button className="bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-blue-600 transition-colors cursor-pointer">
              숙소 보기
            </button>
          </div>

          {/* Back link */}
          <div className="text-center pb-8">
            <Link
              href="/"
              className="text-primary hover:underline text-sm"
            >
              ← 더 많은 맛집 탐색하기
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
