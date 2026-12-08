"use client";

import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { useMoodLitStore } from "@/stores/useMoodLitStore";
import { useBooks } from "@/hooks/useBooks";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import BookResultCard from "./BookResultcard";
import ReadingLoader from "../shared/ReadingLoader";

const BookSearch = () => {
  const { setSearchQuery } = useMoodLitStore();
  const [localQuery, setLocalQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(localQuery.trim());
      setSearchQuery(localQuery.trim());
    }, 300);

    return () => clearTimeout(timer);
  }, [localQuery, setSearchQuery]);

  const { data, isLoading, isError } = useBooks(debouncedQuery);
  const books = data?.items ?? [];
  const hasSearched = Boolean(debouncedQuery);

  const handleClear = () => {
    setLocalQuery("");
    setDebouncedQuery("");
    setSearchQuery("");
  };

  return (
    <section className="w-full space-y-4 py-8 sm:py-10 md:py-14">
      <div className="mx-auto flex w-full max-w-2xl items-center px-1 sm:px-0">
        <div className="relative min-w-0 flex-1">
          <Input
            placeholder="Search for books, authors, or moods..."
            className="h-11 rounded-r-none pr-10 text-sm sm:h-12 sm:text-base"
            name="search-box"
            value={localQuery}
            onChange={(event) => setLocalQuery(event.target.value)}
            aria-label="Search for books"
          />

          {localQuery && (
            <Button
              variant="ghost"
              size="icon"
              aria-label="Clear search"
              className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2"
              onClick={handleClear}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        <Button
          variant="default"
          size="icon-lg"
          aria-label="Search books"
          disabled={!localQuery.trim()}
          className="h-11 w-11 shrink-0 rounded-l-none rounded-r-md sm:h-12 sm:w-12"
        >
          <Search className="h-4 w-4 sm:h-5 sm:w-5" />
        </Button>
      </div>

      <div className="mt-6 flex w-full flex-col items-center sm:mt-8">
        {isLoading && <ReadingLoader label="Finding books for you..." />}

        {isError && (
          <div className="space-y-1 px-4 text-center" role="alert">
            <p className="text-sm font-semibold text-plum sm:text-base">
              We couldn&apos;t find those books.
            </p>
            <p className="text-xs text-light-muted sm:text-sm">
              Check your connection and try again.
            </p>
          </div>
        )}

        {hasSearched && !isLoading && !isError && (
          <p className="mb-6 max-w-full break-words px-4 text-center text-sm font-bold text-plum sm:mb-8 sm:text-base md:text-xl">
            {books.length > 0
              ? `Showing results for "${debouncedQuery}"`
              : `No books found for "${debouncedQuery}"`}
          </p>
        )}

        {!isLoading && !isError && books.length > 0 && (
          <div className="flex w-full flex-col items-center justify-center gap-4 sm:gap-6">
            {books.map((book) => (
              <BookResultCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default BookSearch;
