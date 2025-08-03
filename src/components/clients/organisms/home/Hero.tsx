"use client";

import { Button, Image } from "@heroui/react";
import Hero_One from "@/assets/hero-three.png";
import { Building2, Goal, MoveRight, PartyPopper } from "lucide-react";
import { BookKey } from "lucide-react";

const Hero = () => {
  const features = [
    {
      icon: <BookKey size={30} />,
      text: "Unlock Your Potential, Discover Your Career",
    },
    {
      icon: <PartyPopper size={30} />,
      text: "Where Passion Meets Opportunity",
    },
    {
      icon: <Building2 size={30} />,
      text: "Job Seeking Today, Leading Tomorrow",
    },
    { icon: <Goal size={30} />, text: "Your skills, Your Future, Your Move" },
  ];

  return (
    <div className="bg-hero z-5 absolute mt-[-20%] h-full w-full">
      <div className="h-11/12 relative mt-[15%] w-full">
        <div className="translate-[-50%] absolute left-[50%] top-[50%] z-10 flex h-fit w-[80%] items-center justify-around px-20 py-20 shadow-2xl shadow-gray-500 backdrop-blur-sm">
          <div>
            <div>
              <h1 className="font-hero overflow-visible text-7xl font-bold leading-normal text-white">
                I'm a
                <div>
                  <span className="text-hero">
                    <span>W</span>
                    <span>e</span>
                    <span>b</span>
                    <span>&nbsp;</span>
                    <span>D</span>
                    <span>e</span>
                    <span>v</span>
                    <span>e</span>
                    <span>l</span>
                    <span>o</span>
                    <span>p</span>
                    <span>e</span>
                    <span>r</span>
                  </span>
                </div>
              </h1>
            </div>
            <div className="w-[80%] text-white">
              <ul className="space-y-2">
                {features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3"
                  >
                    <span className="flex-shrink-0">{feature.icon}</span>
                    <span>{feature.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button className="mt-10 rounded-3xl border-2 border-white bg-green-300 py-6 text-lg font-bold shadow-md shadow-white hover:bg-black hover:text-white">
              Get started <MoveRight />
            </Button>
          </div>
          <div className="border-2 border-white shadow-md shadow-white">
            <Image
              alt="Hero One"
              src={Hero_One.src}
              width={500}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
