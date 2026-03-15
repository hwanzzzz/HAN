"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { searchRestaurants, restaurants } from "@/data/restaurants";
import RestaurantCard from "@/components/RestaurantCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [sortBy, setSortBy] = useState<"years" | "rating" | "reviews">("years");

  const results = useMemo(() => {
    const found = query ? searchRestaurants(query) : restaurants;
    return [...found].sort((a, b) => {
      if (sortBy === "years") return b.yearsOpen - a.yearsOpen;
      if (sortBy === "rating") return b.rating - a.rating;
      return b.reviewCount - a.reviewCount;
    });
  }, [query, sortBy]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 py-8">
          {/* Search header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {query ? (
                <>
                  &ldquo;<span className="text-primary">{query}</span>&rdquo;
                  검색 결과
                </>
              ) : (
                "전체 맛집"
              )}
            </h1>
            <p className="text-gray-500">
              총 {results.length}개의 오래된 맛집을 찾았습니다
            </p>
          </div>

          {/* Sort & Filter bar */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="text-sm text-gray-500">정렬:</span>
            {[
              { key: "years" as const, label: "오래된 순" },
              { key: "rating" as const, label: "평점 높은 순" },
              { key: "reviews" as const, label: "리뷰 많은 순" },
            ].map((opt) => (
              <button
                key={opt.key}
                onClick={() => setSortBy(opt.key)}
                className={`px-4 py-1.5 rounded-full text-sm transition-colors cursor-pointer ${
                  sortBy === opt.key
                    ? "bg-primary text-white"
                    : "bg-white text-gray-600 border border-gray-300 hover:border-primary"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Sponsored section */}
          {results.length > 0 && (
            <div className="mb-8">
              <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 rounded-xl p-4 mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded font-semibold">
                    SPONSORED
                  </span>
                  <span className="text-sm text-gray-500">추천 맛집</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {results.slice(0, 2).map((r) => (
                    <RestaurantCard key={r.id} restaurant={r} featured />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Results grid */}
          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((restaurant) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <span className="text-6xl mb-4 block">🔍</span>
              <h2 className="text-xl font-bold text-gray-700 mb-2">
                검색 결과가 없습니다
              </h2>
              <p className="text-gray-500">
                다른 지역이나 키워드로 검색해보세요
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-gray-500">검색 중...</div>
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
