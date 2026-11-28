"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Search,
  ArrowUpRight,
  Clock,
  ChevronDown,
  Filter,
  Check,
  X,
  Sparkles,
} from "lucide-react";
import { newsEventsData, NewsEventItem } from "@/data/newsEventsData";

type TypeFilter = "all" | "events" | "blogs" | "nearest" | "latest";

export function NewsEventsSection() {
  const [activeType, setActiveType] = useState<TypeFilter>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(10);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Compute distinct categories and their counts
  const { categories, categoryCounts } = useMemo(() => {
    const counts: Record<string, number> = {};
    const catSet = new Set<string>();

    newsEventsData.forEach((item) => {
      catSet.add(item.category);
      counts[item.category] = (counts[item.category] || 0) + 1;
    });

    return {
      categories: Array.from(catSet),
      categoryCounts: counts,
    };
  }, []);

  // Filter & Search Logic
  const filteredEvents = useMemo(() => {
    let result = [...newsEventsData];

    // Filter by Type / Time Tab
    if (activeType === "events") {
      result = result.filter((e) => e.categoryType === "event");
    } else if (activeType === "blogs") {
      result = result.filter((e) => e.categoryType === "blog");
    } else if (activeType === "nearest") {
      result = result.filter((e) => e.isNearest);
    } else if (activeType === "latest") {
      result = result.filter((e) => e.isLatest);
    }

    // Filter by Category Dropdown
    if (selectedCategory !== "all") {
      result = result.filter((e) => e.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.organizer.toLowerCase().includes(q) ||
          e.excerpt.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q)
      );
    }

    return result;
  }, [activeType, selectedCategory, searchQuery]);

  // Paginated items
  const visibleItems = useMemo(() => {
    return filteredEvents.slice(0, visibleCount);
  }, [filteredEvents, visibleCount]);

  const hasMore = visibleCount < filteredEvents.length;

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 6, filteredEvents.length));
  };

  const handleResetFilters = () => {
    setActiveType("all");
    setSelectedCategory("all");
    setSearchQuery("");
    setVisibleCount(10);
  };

  const isFiltered =
    activeType !== "all" || selectedCategory !== "all" || searchQuery.trim() !== "";

  return (
    <section className="w-full bg-[#fbfbfb] py-10 sm:py-14 lg:py-16">
      <div className="max-w-[87rem] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Top Controls: Filter Pills, Category Dropdown & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 sm:mb-8">
          {/* Left Side: Type Pills & Category Dropdown */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {/* Filter Pills row */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1.5 sm:pb-0 scrollbar-none">
              <button
                onClick={() => {
                  setActiveType("all");
                  setVisibleCount(10);
                }}
                className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  activeType === "all"
                    ? "bg-[#03401e] text-white shadow-sm ring-1 ring-[#03401e]"
                    : "bg-white text-neutral-800 border border-neutral-300 hover:border-[#03401e] hover:text-[#03401e]"
                }`}
              >
                All Events
              </button>

              <button
                onClick={() => {
                  setActiveType("nearest");
                  setVisibleCount(10);
                }}
                className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  activeType === "nearest"
                    ? "bg-[#03401e] text-white shadow-sm ring-1 ring-[#03401e]"
                    : "bg-white text-neutral-800 border border-neutral-300 hover:border-[#03401e] hover:text-[#03401e]"
                }`}
              >
                Nearest Events
              </button>

              <button
                onClick={() => {
                  setActiveType("latest");
                  setVisibleCount(10);
                }}
                className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  activeType === "latest"
                    ? "bg-[#03401e] text-white shadow-sm ring-1 ring-[#03401e]"
                    : "bg-white text-neutral-800 border border-neutral-300 hover:border-[#03401e] hover:text-[#03401e]"
                }`}
              >
                Latest Event
              </button>

              <button
                onClick={() => {
                  setActiveType("events");
                  setVisibleCount(10);
                }}
                className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  activeType === "events"
                    ? "bg-[#03401e] text-white shadow-sm ring-1 ring-[#03401e]"
                    : "bg-white text-neutral-800 border border-neutral-300 hover:border-[#03401e] hover:text-[#03401e]"
                }`}
              >
                Upcoming Events
              </button>

              <button
                onClick={() => {
                  setActiveType("blogs");
                  setVisibleCount(10);
                }}
                className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  activeType === "blogs"
                    ? "bg-[#03401e] text-white shadow-sm ring-1 ring-[#03401e]"
                    : "bg-white text-neutral-800 border border-neutral-300 hover:border-[#03401e] hover:text-[#03401e]"
                }`}
              >
                Articles &amp; News
              </button>
            </div>

            {/* Category Filter Dropdown */}
            <div className="relative inline-block text-left" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsDropdownOpen((prev) => !prev)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer shadow-sm ${
                  selectedCategory !== "all"
                    ? "bg-[#03401e] text-white border border-[#03401e] ring-1 ring-[#03401e]"
                    : "bg-white text-neutral-800 border border-neutral-300 hover:border-[#03401e] hover:text-[#03401e]"
                }`}
                aria-expanded={isDropdownOpen}
                aria-haspopup="true"
              >
                <Filter
                  className={`w-3.5 h-3.5 ${
                    selectedCategory !== "all" ? "text-[#f9d868]" : "text-neutral-500"
                  }`}
                />
                <span className="max-w-[170px] truncate">
                  {selectedCategory === "all"
                    ? "Category"
                    : selectedCategory}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isDropdownOpen ? "rotate-180" : ""
                  } ${selectedCategory !== "all" ? "text-white" : "text-neutral-400"}`}
                />
              </button>

              {/* Dropdown Menu Popover */}
              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 sm:left-auto sm:right-0 z-50 mt-2 w-72 origin-top-right rounded-2xl bg-white shadow-2xl border border-neutral-200/90 py-2 focus:outline-none"
                  >
                    <div className="px-4 py-2 border-b border-neutral-100 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-neutral-500">
                      <span>Filter By Category</span>
                      {selectedCategory !== "all" && (
                        <button
                          onClick={() => {
                            setSelectedCategory("all");
                            setIsDropdownOpen(false);
                            setVisibleCount(10);
                          }}
                          className="text-[#03401e] hover:underline normal-case text-xs font-semibold cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                    </div>

                    <div className="py-1 max-h-72 overflow-y-auto scrollbar-thin">
                      {/* All Categories Option */}
                      <button
                        onClick={() => {
                          setSelectedCategory("all");
                          setIsDropdownOpen(false);
                          setVisibleCount(10);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-2.5 text-xs sm:text-sm text-left transition-colors cursor-pointer ${
                          selectedCategory === "all"
                            ? "bg-[#03401e]/10 text-[#03401e] font-semibold"
                            : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {selectedCategory === "all" ? (
                            <Check className="w-3.5 h-3.5 text-[#03401e] shrink-0" />
                          ) : (
                            <span className="w-3.5 h-3.5 shrink-0" />
                          )}
                          <span>All Categories</span>
                        </span>
                        <span className="text-xs text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full font-medium">
                          {newsEventsData.length}
                        </span>
                      </button>

                      {/* Individual Categories */}
                      {categories.map((cat) => {
                        const isSelected = selectedCategory === cat;
                        const count = categoryCounts[cat] || 0;
                        return (
                          <button
                            key={cat}
                            onClick={() => {
                              setSelectedCategory(cat);
                              setIsDropdownOpen(false);
                              setVisibleCount(10);
                            }}
                            className={`w-full flex items-center justify-between px-4 py-2.5 text-xs sm:text-sm text-left transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-[#03401e]/10 text-[#03401e] font-semibold"
                                : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900"
                            }`}
                          >
                            <span className="flex items-center gap-2 truncate pr-2">
                              {isSelected ? (
                                <Check className="w-3.5 h-3.5 text-[#03401e] shrink-0" />
                              ) : (
                                <span className="w-3.5 h-3.5 shrink-0" />
                              )}
                              <span className="truncate">{cat}</span>
                            </span>
                            <span className="text-xs text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full font-medium shrink-0">
                              {count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Side: Search Bar Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(10);
              }}
              placeholder="Search blogs or events..."
              className="w-full bg-white border border-neutral-300 rounded-full pl-11 pr-8 py-2.5 text-sm text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#03401e] focus:ring-1 focus:ring-[#03401e] transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 text-xs cursor-pointer p-1"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Results Counter / Info & Active Filter Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-neutral-500 mb-6 px-1">
          <div className="flex flex-wrap items-center gap-2">
            <span>
              Showing <strong className="text-neutral-900 font-semibold">{visibleItems.length}</strong> of{" "}
              <strong className="text-neutral-900 font-semibold">{filteredEvents.length}</strong> articles &amp; events
            </span>

            {/* Active Category Chip */}
            {selectedCategory !== "all" && (
              <span className="inline-flex items-center gap-1.5 bg-[#03401e]/10 text-[#03401e] px-3 py-1 rounded-full text-xs font-medium border border-[#03401e]/20">
                <span>Category: {selectedCategory}</span>
                <button
                  onClick={() => setSelectedCategory("all")}
                  className="hover:text-black cursor-pointer"
                  aria-label="Remove category filter"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {/* Active Type Tab Chip if not 'all' */}
            {activeType !== "all" && (
              <span className="inline-flex items-center gap-1.5 bg-[#03401e]/10 text-[#03401e] px-3 py-1 rounded-full text-xs font-medium border border-[#03401e]/20 capitalize">
                <span>
                  Filter: {activeType === "blogs" ? "Articles" : activeType}
                </span>
                <button
                  onClick={() => setActiveType("all")}
                  className="hover:text-black cursor-pointer"
                  aria-label="Remove type filter"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
          </div>

          {isFiltered && (
            <button
              onClick={handleResetFilters}
              className="text-[#03401e] font-semibold hover:underline cursor-pointer flex items-center gap-1"
            >
              <span>Reset All Filters</span>
            </button>
          )}
        </div>

        {/* Events & Blogs List with #03401e Dark Forest Green Cards */}
        {filteredEvents.length === 0 ? (
          <div className="bg-[#03401e] rounded-[24px] border border-white/10 p-12 text-center my-6 text-white shadow-xl">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-200">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-white">No articles or events found</h3>
            <p className="text-emerald-100/80 text-sm mt-1 max-w-md mx-auto">
              We couldn&apos;t find any articles matching your search query or filters. Try another keyword or clear filters.
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-5 bg-[#f9d868] text-[#03401e] font-semibold px-6 py-2.5 rounded-full text-xs hover:bg-[#e6c452] transition shadow-md cursor-pointer"
            >
              View All Articles
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {visibleItems.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: (index % 5) * 0.08, ease: "easeOut" }}
                className="group bg-[#03401e] rounded-[24px] sm:rounded-[28px] border border-white/10 p-4 sm:p-5 lg:p-6 shadow-[0_4px_24px_rgba(3,64,30,0.22)] hover:shadow-[0_12px_40px_rgba(3,64,30,0.32)] hover:border-white/25 transition-all duration-300 flex flex-col md:flex-row items-stretch md:items-center gap-5 sm:gap-6 lg:gap-7 text-white"
              >
                {/* Left Thumbnail Image */}
                <Link
                  href={`/news-events/${item.slug}`}
                  className="relative w-full md:w-[260px] lg:w-[290px] xl:w-[320px] h-[200px] sm:h-[220px] rounded-[18px] sm:rounded-[20px] overflow-hidden shrink-0 bg-neutral-900 block border border-white/10"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#03401e]/85 backdrop-blur-md text-white text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-sm flex items-center gap-1 border border-white/15">
                    <Clock className="w-3 h-3 text-[#f9d868]" />
                    {item.readTime}
                  </div>
                </Link>

                {/* Main Content Section */}
                <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch py-1">
                  <div>
                    {/* Category Pill Badge */}
                    <div className="mb-2">
                      <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-medium bg-white/15 text-white border border-white/15 tracking-wide">
                        {item.category}
                      </span>
                    </div>

                    {/* Card Heading H2 with exact H4 proportioned typography */}
                    <h2 className="!text-[22px] sm:!text-[24px] lg:!text-[26px] !leading-[1.25] font-bold font-heading text-white tracking-tight line-clamp-2 group-hover:text-[#f9d868] transition-colors">
                      <Link href={`/news-events/${item.slug}`}>
                        {item.title}
                      </Link>
                    </h2>

                    {/* Excerpt Description */}
                    <p className="text-xs sm:text-sm text-emerald-50/80 line-clamp-2 mt-2 leading-relaxed font-normal">
                      {item.excerpt}
                    </p>
                  </div>

                  {/* 
                    Bottom Row: Organizer + Date + 
                    BUTTON on the bottom right side after publish date
                  */}
                  <div className="mt-5 pt-3.5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    {/* Metadata: Organizer & Date */}
                    <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-xs sm:text-sm">
                      <div>
                        <span className="text-[11px] sm:text-xs text-emerald-200/70 font-normal block">
                          Organizer
                        </span>
                        <span className="font-semibold text-white block mt-0.5 truncate max-w-[200px]">
                          {item.organizer}
                        </span>
                      </div>

                      <div>
                        <span className="text-[11px] sm:text-xs text-emerald-200/70 font-normal block">
                          Date
                        </span>
                        <span className="font-semibold text-white block mt-0.5">
                          {item.date}
                        </span>
                      </div>
                    </div>

                    {/* Know More Button: in bottom row right after publish date */}
                    <div className="group/btn flex items-center gap-2 cursor-pointer shrink-0 self-end sm:self-center">
                      <Link
                        href={`/news-events/${item.slug}`}
                        className="bg-[#f9d868] hover:bg-[#e6c452] text-[#03401e] font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-[10px] transition-colors shadow-sm capitalize inline-flex items-center justify-center"
                      >
                        Know More
                      </Link>

                      <Link
                        href={`/news-events/${item.slug}`}
                        aria-label={`Know More about ${item.title}`}
                        className="w-10 h-10 bg-white border border-white/20 text-[#03401e] rounded-[10px] flex items-center justify-center shadow-sm hover:bg-neutral-100 transition-colors shrink-0 group/arrow"
                      >
                        <span className="icon-3d-container">
                          <span className="icon-3d-front">
                            <ArrowUpRight className="w-4 h-4 text-[#03401e]" />
                          </span>
                          <span className="icon-3d-back">
                            <ArrowUpRight className="w-4 h-4 text-[#03401e]" />
                          </span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* Load More Button in bottom */}
        {hasMore && (
          <div className="flex flex-col items-center justify-center mt-12 sm:mt-14 space-y-3">
            <button
              onClick={handleLoadMore}
              className="bg-[#03401e] hover:bg-[#022c15] text-white font-medium text-sm sm:text-base px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 active:scale-95 cursor-pointer ring-1 ring-emerald-700/50"
            >
              <span>Load More Articles</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            <span className="text-xs text-neutral-400">
              Showing {visibleItems.length} of {filteredEvents.length} items
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

export default NewsEventsSection;
