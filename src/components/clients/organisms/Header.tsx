import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { LogIn } from "lucide-react";
import Header_logo from "@/assets/header-bg.jpg";

const Header_Client = () => {

   const navNames = [
      'Home',
      'Companies',
      'CV Template',
      'Jobs',
      'Blog',
      'About'
   ]

   return (
      <header
         className="h-[20%] bg-transparent text-white flex items-center justify-between px-5 py-4 z-10 shadow relative">
         <div className="flex items-center justify-center space-x-5">
            <Avatar>
               <AvatarImage src="https://github.com/shadcn.png" />
               <AvatarFallback>CN</AvatarFallback>


            </Avatar>
            <div>
               <div className="relative"></div>
               <span className="bg-text-logo text-logo animate-logo font-logo shadow-2xs">Kabaxp</span>
            </div>
         </div>
         <nav>
            <div className="rounded-3xl p-0.5 relative overflow-hidden">
               <ul className="flex items-center justify-between gap-3 space-x-2 text-white font-semibold rd-nav">
                  <div className="bd-nav outline-3 outline-offset-2 outline-double rounded-3xl p-10 space-x-12 py-3 shadow-2xl backdrop-blur-xs bg-gradient-to-r from-black via-gray-800 to-black flex gap-3">
                     {
                        navNames.map((name, index) => {
                           return (
                              <li
                                 className="hover:underline underline-offset-6 decoration-amber-100 decoration-4 cursor-pointer"
                                 key={index}>{name}
                              </li>
                           )
                        })
                     }
                  </div>
               </ul>
            </div>
         </nav>
         <div className="flex items-center justify-center space-x-3">
            <Button>Get started</Button>
            <LogIn />
         </div>
      </header>
   )
}

export default Header_Client;