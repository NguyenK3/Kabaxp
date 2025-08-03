import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { LogIn } from "lucide-react";
import Header_logo from "@/assets/header-bg.jpg";

const Header_Client = () => {
  const navNames = [
    "Home",
    "Companies",
    "CV Template",
    "Jobs",
    "Blog",
    "About",
  ];

  return (
    <header className="relative z-10 flex h-[20%] items-center justify-between bg-transparent px-5 py-4 text-white shadow">
      <div className="flex items-center justify-center space-x-5">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <div>
          <div className="relative"></div>
          <span className="bg-text-logo text-logo animate-logo font-logo shadow-2xs">
            Kabaxp
          </span>
        </div>
      </div>
      <nav>
        <div className="relative overflow-hidden rounded-3xl p-0.5">
          <ul className="rd-nav flex items-center justify-between gap-3 space-x-2 font-semibold text-white">
            <div className="bd-nav outline-3 backdrop-blur-xs flex gap-3 space-x-12 rounded-3xl bg-gradient-to-r from-black via-gray-800 to-black p-10 py-3 shadow-2xl outline-double outline-offset-2">
              {navNames.map((name, index) => {
                return (
                  <li
                    className="underline-offset-6 cursor-pointer decoration-amber-100 decoration-4 hover:underline"
                    key={index}
                  >
                    {name}
                  </li>
                );
              })}
            </div>
          </ul>
        </div>
      </nav>
      <div className="flex items-center justify-center space-x-3">
        <Button>Get started</Button>
        <LogIn />
      </div>
    </header>
  );
};

export default Header_Client;
