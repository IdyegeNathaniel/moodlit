"use client";

import Image from "next/image";
import { BookOpen } from "lucide-react";
import type { GoogleBookVolume } from "@/types/book";

interface BookResultCardProps {
  book: GoogleBookVolume;
  onClick?: () => void;
}

const BookResultCard = ({ book, onClick }: BookResultCardProps) => {
  const { title, authors, imageLinks, description, pageCount, printType, publishedDate, categories } = book.volumeInfo;

  const thumbnail = imageLinks?.thumbnail?.replace("http://", "https://");

  const isClickable = Boolean(onClick);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!onClick) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick();
    }
  };

  return (
    <article
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={isClickable ? "button" : undefined}
      tabIndex={isClickable ? 0 : undefined}
      className={`
        bg-bg-light
        border border-border-light
        hover:border-plum
        rounded-lg
        shadow-sm
        overflow-hidden
        transition-all
        duration-300
        flex
        h-full
        px-3
        md:px-6
        py-2
        md:py-4
        gap-3
        ${
          isClickable
            ? "cursor-pointer hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
            : ""
        }
      `}
    >

      {/* Cover */}
      <div className="relative flex shrink-0 w-30 h-40 md:w-40 md:h-56 overflow-hidden bg-gray-100">
        {thumbnail ? (
          <Image
            src={thumbnail}
            alt={`Cover of ${title}`}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="
              object-cover
            "
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <BookOpen className="w-10 h-10 text-light-muted" />
            <p className="text-xs text-light-muted">No cover available</p>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1">
        <div className="flex flex-col mb-2 space-y-1">
          <h3 className="font-bold text-base md:text-lg lg:text-xl leading-relaxed tracking-wide line-clamp-2 uppercase">
            {title}
          </h3>

          <p className="text-sm md:text-base lg:text-lg font-semibold tracking-wide text-light-muted line-clamp-1 uppercase">
            {authors?.join(", ") || "Unknown author"}
          </p>

          <p>{pageCount} Pages • {printType ? "HardCover" : "Paperback"} • {`${publishedDate.slice(0, 4)}`}</p>

        <span className="flex space-x-1.5">

          {
           categories.map((c, index) =>(
            <p key={index} className="text-xs md:text-sm text-plum font-semibold border border-gray-400 px-1">{c}</p>
           )) 
          }
        </span>
        </div>

        {description && (
          <p className="text-xs md:text-sm tracking-tight text-light-muted line-clamp-3">
            {description}
          </p>
        )}
      </div>
    </article>
  );
};

export default BookResultCard;
