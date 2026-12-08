import EmptyShelf from "@/components/shelves/EmptyShelf";
export default function ReadingShelfPage() { return <main className="w-full max-w-6xl mx-auto px-4 py-12 md:py-20"><h1 className="text-3xl md:text-4xl font-bold">Currently reading</h1><p className="text-light-muted mt-2">Your in-progress reads will appear here.</p><EmptyShelf activeTab="Reading" /></main>; }
