import Image from "next/image";
import readingPanda from "@/public/images/Reading-panda.gif";

const ReadingLoader = ({ label = "Loading..." }: { label?: string }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-10" role="status" aria-live="polite">
    <Image src={readingPanda} alt="A panda reading a book" width={180} height={180} unoptimized />
    <p className="text-sm text-light-muted">{label}</p>
  </div>
);

export default ReadingLoader;
