"use client";

import BookSearch from "@/components/books/BookSearch";
import { useEffect, useState } from "react";

const getTimings = () => {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) {
    return {
      title: "A new day, a new story to get lost in.",
      subtitle: "Start your morning with something worth turning the page for.",
    };
  }

  if (hour >= 12 && hour < 17) {
    return {
      title: "Whatever the mood, there’s a story for it.",
      subtitle: "Take a little break and find your next read.",
    };
  }

  if (hour >= 17 && hour < 21) {
    return {
      title: "Slow down. Find something that feels right.",
      subtitle: "Let the day fade into a good story.",
    };
  }

  return {
    title: "Still up? There’s a story waiting for you. 🌙",
    subtitle: "Find something to keep you company tonight.",
  };
};

export default function BooksPage() {
  const greeting = getTimings();

  return (
    <section className="w-full min-h-50 py-10 md:py-20">
      <div className="container max-w-7xl h-full flex flex-col items-center justify-center gap-5 mx-auto ">
        {/* TIME */}
        <div className="flex flex-col gap-3 items-center text-center mt-5">
          <h2 className="text-2xl md:text-5xl font-bold">{greeting.title}</h2>
          <p className="text-light-muted text-sm md:text-base max-w-lg">
            {greeting.subtitle}
          </p>
        </div>

        {/* SEARCH BOX */}
        <div className="w-full md:w-7xl flex items-center px-4 mb-10">
          <BookSearch />
        </div>
      </div>
    </section>
  );
}
