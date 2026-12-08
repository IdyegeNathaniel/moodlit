import Image from "next/image";
import NoBook from "@/app/assets/images/no-book.png";

const EmptyShelf: React.FC<{activeTab: string}> = ({ activeTab }) => {
  return (
    <div className="flex flex-col items-center justify-center">
      <p className="text-sm md:text-base text-center font-bold">
        {activeTab === "Trending" ? "No trending books" : "No recent books"}
      </p>
      <Image src={NoBook} width={280} height={280} sizes="(max-width: 640px) 220px, 280px" quality={70} alt="No books in this shelf" />
    </div>
  );
};

export default EmptyShelf;
