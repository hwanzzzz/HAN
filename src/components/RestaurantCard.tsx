import Link from "next/link";
import { Restaurant } from "@/data/restaurants";

interface Props {
  restaurant: Restaurant;
  featured?: boolean;
}

export default function RestaurantCard({ restaurant, featured }: Props) {
  const getBadgeColor = (years: number) => {
    if (years >= 80) return "bg-red-100 text-red-700";
    if (years >= 50) return "bg-orange-100 text-orange-700";
    if (years >= 30) return "bg-yellow-100 text-yellow-700";
    return "bg-green-100 text-green-700";
  };

  const getBadgeLabel = (years: number) => {
    if (years >= 80) return "전설의 맛집";
    if (years >= 50) return "반세기 맛집";
    if (years >= 30) return "30년 전통";
    return "10년 이상";
  };

  return (
    <Link href={`/restaurant/${restaurant.id}`}>
      <div
        className={`bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer ${
          featured ? "ring-2 ring-primary" : ""
        }`}
      >
        {/* Image placeholder */}
        <div className="h-48 bg-gradient-to-br from-orange-100 to-yellow-50 flex items-center justify-center relative">
          <span className="text-6xl">
            {restaurant.category === "냉면"
              ? "🍜"
              : restaurant.category === "설렁탕" || restaurant.category === "설농탕"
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
          {featured && (
            <div className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-2 py-1 rounded">
              AD 추천
            </div>
          )}
          <div
            className={`absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full ${getBadgeColor(
              restaurant.yearsOpen
            )}`}
          >
            {restaurant.yearsOpen}년
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-lg font-bold text-gray-900">
              {restaurant.name}
            </h3>
            <span
              className={`text-xs px-2 py-0.5 rounded-full ${getBadgeColor(
                restaurant.yearsOpen
              )}`}
            >
              {getBadgeLabel(restaurant.yearsOpen)}
            </span>
          </div>

          <p className="text-sm text-gray-500 mb-2">
            {restaurant.category} · {restaurant.district}
          </p>

          <p className="text-sm text-gray-600 line-clamp-2 mb-3">
            {restaurant.description}
          </p>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1">
              <span className="text-yellow-500">★</span>
              <span className="font-semibold text-gray-700">
                {restaurant.rating}
              </span>
              <span className="text-gray-400">
                ({restaurant.reviewCount.toLocaleString()})
              </span>
            </div>
            <span className="text-gray-500">{restaurant.priceRange}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
