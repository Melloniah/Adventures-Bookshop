"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { categoryAPI } from "../../lib/api";

// Exported because other components may import it
export const categoryIcons = {
  "pre-school": "🎨",
  "grade-1": "✏️",
  "grade-2": "📝",
  "grade-3": "📖",
  "grade-4": "📓",
  "arts": "🖌️",
  "stationery": "🖊️",
  "technology": "💻",
  "books": "📚",
};

export default function CategorySection() {
  const [categories, setCategories] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await categoryAPI.getCategoryHierarchy();
        setCategories(res.data || []);
      } catch (err) {
        console.error("Failed to fetch category tree:", err);
      }
    };
    fetchCategories();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // All categories flat list for dropdown
  const allCategories = categories.flatMap((cat) => [
    cat,
    ...(cat.subcategories || []),
  ]);

  return (
    <section className="py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header row: button on the left, title next to it */}
        <div className="flex items-center gap-4">

          {/* All Categories dropdown trigger */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen((prev) => !prev)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors shadow-sm"
            >
              {/* Hamburger icon */}
              <span className="flex flex-col gap-1">
                <span className="block w-4 h-0.5 bg-white rounded" />
                <span className="block w-4 h-0.5 bg-white rounded" />
                <span className="block w-4 h-0.5 bg-white rounded" />
              </span>
              <span className="hidden sm:inline">All Categories</span>
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown panel */}
            {dropdownOpen && (
              <div className="absolute left-0 mt-2 w-72 sm:w-80 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
                <div className="p-3 bg-blue-600">
                  <p className="text-white font-semibold text-sm">All Categories</p>
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-gray-50">
                  {allCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/products?category=${cat.slug}`}
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 hover:text-blue-700 transition-colors group"
                    >
                      <span className="text-xl">
                        {categoryIcons[cat.slug] || "🛒"}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-gray-800 group-hover:text-blue-700">
                          {cat.name}
                        </p>
                        {cat.description && (
                          <p className="text-xs text-gray-400 line-clamp-1">
                            {cat.description}
                          </p>
                        )}
                      </div>
                      <svg
                        className="w-4 h-4 ml-auto text-gray-300 group-hover:text-blue-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  ))}
                </div>
                <div className="p-3 border-t border-gray-100 bg-gray-50">
                  <Link
                    href="/categories"
                    onClick={() => setDropdownOpen(false)}
                    className="block text-center text-sm text-blue-700 font-semibold hover:underline"
                  >
                    Browse All Categories →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Shop By Category
          </h2>
        </div>
      </div>
    </section>
  );
}