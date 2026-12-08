"use client";

import { BookOpen } from "lucide-react";

interface BookCardProps {
  mood: { id: string; name: string; description: string; icon: React.ReactNode; color: string };
  bookCount?: number;
  isCountLoading?: boolean;
  onClick?: () => void;
}

const BookCard = ({ mood, bookCount, isCountLoading, onClick }: BookCardProps) => (
  <button type="button" onClick={onClick} className="group flex h-full min-h-64 w-full flex-col rounded-2xl border border-border-light bg-bg-light p-7 text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-plum/40" onMouseEnter={(event) => { event.currentTarget.style.borderColor = mood.color; }} onMouseLeave={(event) => { event.currentTarget.style.borderColor = ""; }}>
    <span className="flex h-14 w-14 items-center justify-center text-5xl transition-transform duration-300 group-hover:scale-105">{mood.icon}</span>
    <h2 className="mt-6 min-h-14 text-xl font-bold leading-tight md:text-2xl">{mood.name}</h2>
    <p className="mt-3 min-h-12 text-sm leading-relaxed text-light-muted">{mood.description}</p>
    <span className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-gray-200 px-4 py-1.5 text-sm text-light-muted"><BookOpen size={14} />{isCountLoading ? "Loading books..." : `${(bookCount ?? 0).toLocaleString()} ${bookCount === 1 ? "book" : "books"}`}</span>
  </button>
);

export default BookCard;
