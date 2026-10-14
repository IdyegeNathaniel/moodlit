"use client";

import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Search, X } from "lucide-react";
import { useMoodLitStore } from "@/stores/useMoodLitStore";
import { useEffect, useState } from "react";
import { useBooks } from "@/hooks/useBooks";
import BookResultCard from "./BookResultcard";


const mock_books = [
  {
    "id": "TopGEBABQBAJ",
    "volumeInfo": {
      "title": "Look Closer",
      "authors": ["David Ellis"],
      "imageLinks": {
        "smallThumbnail":
          "http://books.google.com/books/content?id=TopGEAAAQBAJ&printsec=frontcover&img=1&zoom=5&source=gbs_api",
        "thumbnail":
          "http://books.google.com/books/content?id=TopGEAAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      },
      "publishedDate": "2022-07-05",
      "description":
        "“Wildly entertaining.”—New York Times Book Review From the bestselling and award-winning author comes a wickedly clever and fast-paced novel of greed, revenge, obsession—and quite possibly the perfect murder. Simon and Vicky couldn’t seem more normal: a wealthy Chicago couple, he a respected law professor, she an advocate for domestic violence victims. A stable, if unexciting marriage. But one thing’s for sure: absolutely nothing is what it seems. The pair are far from normal, and one of them just may be a killer. When the body of a beautiful socialite is found hanging in a mansion in a nearby suburb, Simon and Vicky’s secrets begin to unravel. A secret whirlwind affair. A twenty-million-dollar trust fund about to come due. A decades-long grudge and obsession with revenge. These are just a few of the lies that make up the complex web... and they will have devastating consequences. And while both Vicky and Simon are liars, just who exactly is conning who? Part Gone Girl and part Strangers on a Train, Look Closer is a wild rollercoaster of a read that will have you questioning everything you think you know.",
      "pageCount": 481,
        "printType": "BOOK",
        "categories": [
          "Fiction", "Dark", "Sci-Fi", "Thriller"
        ],
      "averageRating": 5,
    },
  },
 
  {
    "id": "TopGECABQBAJ",
    "volumeInfo": {
      "title": "Look Closer",
      "authors": ["David Ellis"],
      "imageLinks": {
        "smallThumbnail":
          "http://books.google.com/books/content?id=TopGEAAAQBAJ&printsec=frontcover&img=1&zoom=5&source=gbs_api",
        "thumbnail":
          "http://books.google.com/books/content?id=TopGEAAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      },
      "publishedDate": "2022-07-05",
      "description":
        "“Wildly entertaining.”—New York Times Book Review From the bestselling and award-winning author comes a wickedly clever and fast-paced novel of greed, revenge, obsession—and quite possibly the perfect murder. Simon and Vicky couldn’t seem more normal: a wealthy Chicago couple, he a respected law professor, she an advocate for domestic violence victims. A stable, if unexciting marriage. But one thing’s for sure: absolutely nothing is what it seems. The pair are far from normal, and one of them just may be a killer. When the body of a beautiful socialite is found hanging in a mansion in a nearby suburb, Simon and Vicky’s secrets begin to unravel. A secret whirlwind affair. A twenty-million-dollar trust fund about to come due. A decades-long grudge and obsession with revenge. These are just a few of the lies that make up the complex web... and they will have devastating consequences. And while both Vicky and Simon are liars, just who exactly is conning who? Part Gone Girl and part Strangers on a Train, Look Closer is a wild rollercoaster of a read that will have you questioning everything you think you know.",
      "pageCount": 481,
        "printType": "BOOK",
        "categories": [
          "Fiction"
        ],
      "averageRating": 5,
    },
  },
 
  {
    "id": "TopGEAABQMAJ",
    "volumeInfo": {
      "title": "Look Closer",
      "authors": ["David Ellis"],
      "imageLinks": {
        "smallThumbnail":
          "http://books.google.com/books/content?id=TopGEAAAQBAJ&printsec=frontcover&img=1&zoom=5&source=gbs_api",
        "thumbnail":
          "http://books.google.com/books/content?id=TopGEAAAQBAJ&printsec=frontcover&img=1&zoom=1&source=gbs_api",
      },
      "publishedDate": "2022-07-05",
      "description":
        "“Wildly entertaining.”—New York Times Book Review From the bestselling and award-winning author comes a wickedly clever and fast-paced novel of greed, revenge, obsession—and quite possibly the perfect murder. Simon and Vicky couldn’t seem more normal: a wealthy Chicago couple, he a respected law professor, she an advocate for domestic violence victims. A stable, if unexciting marriage. But one thing’s for sure: absolutely nothing is what it seems. The pair are far from normal, and one of them just may be a killer. When the body of a beautiful socialite is found hanging in a mansion in a nearby suburb, Simon and Vicky’s secrets begin to unravel. A secret whirlwind affair. A twenty-million-dollar trust fund about to come due. A decades-long grudge and obsession with revenge. These are just a few of the lies that make up the complex web... and they will have devastating consequences. And while both Vicky and Simon are liars, just who exactly is conning who? Part Gone Girl and part Strangers on a Train, Look Closer is a wild rollercoaster of a read that will have you questioning everything you think you know.",
      "pageCount": 481,
        "printType": "BOOK",
        "categories": [
          "Fiction"
        ],
      "averageRating": 5,
    },
  },
 
];

const BookSearch = () => {
  const { setSearchQuery } = useMoodLitStore();
  const [localQuery, setLocalQuery] = useState<string>("");

  const [debouncedQuery, setDebouncedQuery] = useState<string>("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(localQuery);
      setSearchQuery(localQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [localQuery, setSearchQuery]);

  // const { data, isLoading, isError } = useBooks(debouncedQuery);
  // const books = data?.items ?? [];
  const books = mock_books;

  const handleSearch = () => {
    setSearchQuery(localQuery);
    setDebouncedQuery(localQuery);
  };

  const handleClear = () => {
    setLocalQuery("");
    setSearchQuery("");
    setDebouncedQuery("");
  };

  return (
    <section className="w-full flex flex-col justify-center items-center py-10 md:py-14 space-y-4">
      <div className="container relative w-full md:max-w-2xl flex items-center">
        <div className="relative flex-1">
          <Input
            placeholder="search for books, authors, or moods..."
            className="rounded-tr-none rounded-br-none"
            name="search-box"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
          />

          {/* CLEAR BUTTON */}
          {localQuery && (
            <Button
              variant="ghost"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 hover:bg-transparent border-0 text-xs"
              size={"icon"}
              onClick={handleClear}
            >
              clear
            </Button>
          )}
        </div>
        {/* SEARCH BUTTON */}
        <Button
          variant="default"
          className="rounded-tl-none rounded-bl-none rounded-tr-md rounded-br-md"
          size={"icon-lg"}
          onClick={handleSearch}
          disabled={!localQuery}
        >
          <Search className="w-4 h-4" />
        </Button>
      </div>

      {/* Results */}
      <div className="w-full flex flex-col items-center mt-8">
        <div className="text-center mb-5 md:mb-10">

        {/* {isLoading && (
          <p className="text-sm text-muted-foreground">Searching...</p>
        )}

        {isError && (
          <p className="text-sm text-red-500">
            Error occurred while fetching books.
          </p>
        )} */}

        {
          books && (
            <p className="text-base md:text-xl text-plum font-bold">
              showing results for "{localQuery}"
            </p>
          )
        }
        </div>

        

        {books.length > 0 && (
          
          <div className="w-full flex flex-col items-center justify-center gap-6">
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


