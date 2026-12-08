"use client";

import { useQueries } from "@tanstack/react-query";
import { moods } from "@/Const";
import { getBooks } from "@/service/books";
import BookCard from "../books/BookCard";
import { useMoodLitStore } from "@/stores/useMoodLitStore";
import { useRouter } from "next/navigation";

const MoodSelector = () => {
  const { setSelectedMood } = useMoodLitStore();
  const router = useRouter();
  const moodQueries = useQueries({ queries: moods.map((mood) => ({ queryKey: ["books", mood.query], queryFn: () => getBooks(mood.query), staleTime: 1000 * 60 * 5, refetchOnWindowFocus: false })) });

  return <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch gap-5 px-4 md:px-6 py-10">{moods.map((mood, index) => <BookCard key={mood.id} mood={mood} bookCount={moodQueries[index]?.data?.totalItems} isCountLoading={moodQueries[index]?.isLoading ?? true} onClick={() => { setSelectedMood(mood.id); router.push(`/moods/${mood.id}`); }} />)}</div>;
};

export default MoodSelector;
