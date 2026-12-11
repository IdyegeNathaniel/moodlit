"use client";

import { ArrowRightIcon, Globe, Moon } from "lucide-react";
import { useEffect, useState } from "react";
import { Switch } from "../ui/switch";
import { Label } from "../ui/label";

const THEME_KEY = "moodlit-theme";

const MoreOpts: React.FC = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem(THEME_KEY);
    const shouldUseDark = storedTheme === "dark";
    setIsDark(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, []);

  const handleThemeChange = (checked: boolean) => {
    setIsDark(checked);
    document.documentElement.classList.toggle("dark", checked);
    window.localStorage.setItem(THEME_KEY, checked ? "dark" : "light");
  };

  return (
    <div className="absolute right-5 top-14 z-30 h-24 w-60 rounded-lg bg-white shadow-lg dark:bg-slate-800 md:h-36 md:p-2">
      <div className="flex h-full w-full flex-col gap-1 md:gap-3">
        <div className="flex h-1/2 w-full items-center justify-center gap-2 rounded-lg px-2 transition-colors hover:bg-plum-light/10 md:px-4">
          <Moon size={18} />
          <span className="flex flex-1 items-center justify-between">
            <Label htmlFor="switch-mode" className="text-center">Dark mode</Label>
            <Switch id="switch-mode" size="default" checked={isDark} onCheckedChange={handleThemeChange} aria-label="Toggle dark mode" />
          </span>
        </div>

        <div className="flex h-1/2 w-full items-center justify-center gap-2 rounded-lg px-2 transition-colors hover:bg-plum-light/10 md:px-4">
          <Globe size={18} />
          <div className="flex flex-1 items-center justify-between">
            <p className="text-center">Language</p>
            <span className="flex cursor-pointer items-center justify-center gap-2">
              <p className="text-sm font-semibold">English</p>
              <ArrowRightIcon size={16} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MoreOpts;
