"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";

const queryClient = new QueryClient()

export default function Providers({ children } : { children: React.ReactNode }) {
  useEffect(() => {
    const isDark = window.localStorage.getItem("moodlit-theme") === "dark";
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
        {children}
    </QueryClientProvider>
  )
}
