import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-neutral-200 px-6 py-2 mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr_1fr_.5fr] gap-8 md:gap-10 lg:gap-16 mx-2 md:mx-20 py-2 md:py-10 px-0 md:px-3">
        {/* GRID1 */}
        <div className="flex flex-col items-start gap-2">
          <h2 className="flex shtink-0 text-3xl md:text-[2rem] font-bold bg-linear-to-r from-plum to-coral bg-clip-text text-transparent">
            MoodLit
          </h2>
          <p className="max-w-72 text-sm leading-relaxed ">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Adipisci
            necessitatibus aspernatur veritatis tenetur voluptatibus illum
            deleniti praesentium ipsam eius sunt. 
          </p>
        </div>

        {/* GRID2 */}
        <div className="text-start">
          <h2 className="font-medium text-lg mb-2 bg-linear-to-r from-plum to-coral bg-clip-text text-transparent">Quick Links</h2>
          <ul className="flex flex-col gap-2 text-sm text-plum-light ">
            {["Support", "Pricing", "Policies"].map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* GRID3 */}
        <div className="text-start">
          <h2 className="font-medium text-lg mb-2 bg-linear-to-r from-plum to-coral bg-clip-text text-transparent">Contact</h2>
          <ul className="flex flex-col gap-2 text-sm text-plum-light">
            <li>+234 801 234 5678</li>
            <li>hello@Moodlit.com</li>
            <li>123 Taste Blvd, Lagos, Nigeriat</li>
          </ul>
        </div>

        {/* GRID4 */}
        
         <div className="flex items-center justify-center text-center">
          <ul className="flex gap-2 text-sm text-plum-light">
            <li>FB</li>
            <li>TW</li>
            <li>In</li>
            <li>IG</li>
          </ul>
        </div> 
      </div>
      <div className="text-center py-4 px-8 text-light-muted border-t border-light">
        <p className="text-xs md:text-sm font-">
          © 2026 Moodlit. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
