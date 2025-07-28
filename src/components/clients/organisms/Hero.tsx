'use client';

import {Button, Image} from "@heroui/react";
import Hero_One from "@/assets/hero-three.png";
import {Building2, Goal, MoveRight, PartyPopper} from "lucide-react";
import {BookKey} from "lucide-react";

const Hero = () => {
    const features = [
        {icon: <BookKey size={30}/>, text: "Unlock Your Potential, Discover Your Career"},
        {icon: <PartyPopper size={30}/>, text: "Where Passion Meets Opportunity"},
        {icon: <Building2 size={30}/>, text: "Job Seeking Today, Leading Tomorrow"},
        {icon: <Goal size={30}/>, text: "Your skills, Your Future, Your Move"}
    ];

    return (
        <div className="w-full h-full bg-hero absolute mt-[-20%] z-5">
            <div className="h-11/12 w-full relative mt-[15%]">
                <div
                    className="absolute z-10 h-fit py-20 w-[80%] shadow-gray-500 shadow-2xl backdrop-blur-sm top-[50%] left-[50%] translate-[-50%] flex justify-around items-center px-20">
                    <div>
                        <div>
                            <h1 className="overflow-visible font-hero text-7xl leading-normal font-bold text-white">
                                I'm a
                                <div>
                           <span className="text-hero">
                              <span>W</span><span>e</span><span>b</span><span>&nbsp;</span>
                              <span>D</span><span>e</span><span>v</span><span>e</span><span>l</span><span>o</span><span>p</span><span>e</span><span>r</span>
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

                        <Button
                            className="bg-green-300 hover:bg-black hover:text-white border-2 border-white font-bold mt-10 rounded-3xl text-lg shadow-white shadow-md py-6">Get
                            started <MoveRight/>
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
    )
}

export default Hero;