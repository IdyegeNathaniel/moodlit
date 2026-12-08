import Link from "next/link";
import { BookCheck, BookOpen, Bookmark } from "lucide-react";

const shelves = [
  { href: "/shelves/reading", label: "Currently reading", description: "Books you are reading now", icon: BookOpen },
  { href: "/shelves/finished", label: "Finished", description: "Books you have completed", icon: BookCheck },
  { href: "/shelves/want-to-read", label: "Want to read", description: "Books saved for later", icon: Bookmark },
];

export default function ShelvesPage() {
  return <main className="w-full max-w-6xl mx-auto px-4 py-12 md:py-20"><div className="mb-10"><p className="text-sm font-semibold text-plum">Your library</p><h1 className="text-3xl md:text-5xl font-bold mt-2">Your shelves</h1><p className="text-light-muted mt-3">Keep track of the stories you are reading and the ones waiting for you.</p></div><div className="grid gap-5 md:grid-cols-3">{shelves.map(({ href, label, description, icon: Icon }) => <Link key={href} href={href} className="border border-border-light rounded-xl p-6 hover:border-plum hover:-translate-y-1 transition-all"><Icon className="w-8 h-8 text-plum mb-8" /><h2 className="font-semibold text-lg">{label}</h2><p className="text-sm text-light-muted mt-2">{description}</p><span className="text-sm text-plum font-semibold inline-block mt-6">Open shelf →</span></Link>)}</div></main>;
}
