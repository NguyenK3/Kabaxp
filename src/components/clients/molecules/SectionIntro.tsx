import {useRef, useState} from "react";
import TimeLineOne from "@/assets/timeline-one.jpg";
import TimeLineTwo from "@/assets/timeline-three.jpg";
import TimeLineThree from "@/assets/timeline-two.jpg";
import {Award, BarChart2, Building2, Globe, Lightbulb, Rocket, TrendingUp, Users, Zap} from "lucide-react";
import {AnimatePresence, motion, LayoutGroup} from "motion/react";
import TimelineCarousel from "@/components/clients/molecules/TimelineCarousel";
import {Image} from "@heroui/react";

interface TimeLineImg {
    id: number,
    src: {
        src: string,
    }
}

const SectionIntro = () => {
    const [urls, setUrls] = useState<TimeLineImg[]>([
        {id: 1, src: TimeLineOne},
        {id: 2, src: TimeLineTwo},
        {id: 3, src: TimeLineThree}
    ])

    const timelineData = [
        {
            id: 1,
            year: "2019",
            title: "Company Founded",
            description: "Started as a small team with big dreams in a garage in Silicon Valley",
            milestone: "The Beginning",
            icon: Rocket,
            color: "from-red-400 to-yellow-500",
            lightColor: "from-blue-100 to-purple-100",
            achievements: ["3 Co-founders", "First Office", "Initial Vision"],
        },
        {
            id: 2,
            year: "2020",
            title: "First Major Client",
            description: "Secured our first enterprise client and delivered a game-changing solution",
            milestone: "Breaking Through",
            icon: Lightbulb,
            color: "from-green-500 to-blue-500",
            lightColor: "from-green-100 to-blue-100",
            achievements: ["$1M Revenue", "10 Employees", "3 Major Projects"],
        },
        {
            id: 3,
            year: "2021",
            title: "Series A Funding",
            description: "Raised $5M in Series A funding to accelerate growth and expand our team",
            milestone: "Scaling Up",
            icon: TrendingUp,
            color: "from-purple-500 to-pink-500",
            lightColor: "from-purple-100 to-pink-100",
            achievements: ["$5M Funding", "25 Employees", "New Office"],
        },
        {
            id: 4,
            year: "2022",
            title: "Global Expansion",
            description: "Opened offices in Europe and Asia, serving clients across 3 continents",
            milestone: "Going Global",
            icon: Globe,
            color: "from-orange-500 to-red-500",
            lightColor: "from-orange-100 to-red-100",
            achievements: ["3 Continents", "50+ Clients", "100 Projects"],
        },
        {
            id: 5,
            year: "2023",
            title: "Industry Recognition",
            description: "Won multiple awards for innovation and became a leader in our field",
            milestone: "Excellence Achieved",
            icon: Award,
            color: "from-yellow-500 to-orange-500",
            lightColor: "from-yellow-100 to-orange-100",
            achievements: ["5 Awards", "Industry Leader", "200+ Projects"],
        },
        {
            id: 6,
            year: "2024",
            title: "AI Integration",
            description: "Launched AI-powered solutions and established our research division",
            milestone: "Future Forward",
            icon: Zap,
            color: "from-cyan-500 to-blue-500",
            lightColor: "from-cyan-100 to-blue-100",
            achievements: ["AI Division", "Research Lab", "Next-Gen Products"],
        },
    ]

    const achievementIcons = {
        "3 Co-founders": Users,
        "First Office": Building2,
        "Initial Vision": BarChart2,
        "$1M Revenue": BarChart2,
        "10 Employees": Users,
        "3 Major Projects": Rocket,
        "$5M Funding": BarChart2,
        "25 Employees": Users,
        "New Office": Building2,
        "3 Continents": Globe,
        "50+ Clients": Lightbulb,
        "100 Projects": TrendingUp,
        "5 Awards": Award,
        "Industry Leader": Award,
        "200+ Projects": TrendingUp,
        "AI Division": Zap,
        "Research Lab": Lightbulb,
        "Next-Gen Products": Rocket,
    };



    const [removed, setRemoved] = useState<string | null>(null);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleSwipe = (id: number, item: TimeLineImg) => {
        setUrls(prev => prev.filter(x => x.id !== id));
        setRemoved(item.src.src);

        // Khởi động một timeout để undo sau 3 giây
        timerRef.current = setTimeout(() => {
            setUrls(prev => [item, ...prev]); // Khôi phục ảnh đã bị xóa
            setRemoved(null); // Reset trạng thái xóa
        }, 1000);

    };

    return (
        <div className={"w-full mt-5 gap-30 grid grid-cols-2"}>
            <div className={"stack-timeline w-full py-10"}>
                <div className={"w-full h-[80%] backdrop-blur-lg rounded-4xl shadow-md shadow-white"}>
                    {
                        <AnimatePresence initial={false}>
                            {
                                urls.map((url, index) => (
                                    <motion.div
                                        layout
                                        key={url.id}
                                        className="card-timeline w-full h-[80%]"
                                        drag="y"
                                        dragConstraints={{left: 0, right: 0, top: 0, bottom: 0}}
                                        dragElastic={0.3}
                                        onDragEnd={(e, info) => {
                                            if (info.velocity.y < -500 || info.offset.x < -100) {
                                                handleSwipe(url.id, url)
                                            }
                                        }}
                                        initial={{opacity: 1, y: 0, rotate: 0}}
                                        exit={{
                                            opacity: 0,
                                            y: -150,
                                            transition: {type: 'spring', stiffness: 400, damping: 40}
                                        }}

                                        whileDrag={{
                                            scale: 1.1,
                                            rotate: 0,
                                            boxShadow: '0px 10px 25px rgba(0,0,0,0.3)',
                                        }}
                                        style={{touchAction: 'none'}}
                                    >
                                        <Image
                                            draggable={false}
                                            key={index}
                                            src={url.src.src}
                                            alt="Timeline"
                                            className="object-cover object-center"
                                        />
                                    </motion.div>
                                ))
                            }
                        </AnimatePresence>
                    }
                </div>
            </div>
            <div
                className={"w-full backdrop-blur-lg rounded-3xl"}>
                <motion.div initial={{opacity: 0, y: -20}} animate={{opacity: 1, y: 0}} className="mb-8">
                    {/* Main Title with Enhanced Styling */}
                    <div className="relative flex flex-col items-center justify-center gap-4">
                        <div className="text-6xl py-5 font-black bg-gradient-to-r from-gray-800 via-purple-600 to-blue-600 bg-clip-text text-transparent mb-4 relative">
                            Our Journey
                            {/* Decorative underline */}
                            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"></div>
                            {/* Floating decorative elements */}
                            <div className="absolute -top-6 -left-8 w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse"></div>
                            <div className="absolute -top-4 -right-6 w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full animate-pulse delay-300"></div>
                            <div className="absolute -bottom-6 -left-4 w-2 h-2 bg-gradient-to-r from-orange-400 to-red-400 rounded-full animate-pulse delay-700"></div>
                        </div>
                    </div>

                    {/* Enhanced Subtitle */}
                    <div className="relative flex flex-col items-center justify-center gap-4">
                        <p className="text-xl font-bold text-gray-600 mb-2">From startup to industry leader</p>
                        <p className="text-sm text-gray-500 font-medium italic">Building the future, one milestone at a time</p>

                        {/* Decorative quote marks */}
                        {/*<div className="absolute -left-8 top-0 text-4xl text-purple-200 font-serif">"</div>*/}
                        {/*<div className="absolute -right-8 bottom-0 text-4xl text-purple-200 font-serif">"</div>*/}
                    </div>
                    {/* Stats Banner */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="mt-6 flex justify-center space-x-8"
                    >
                        <div className="text-center">
                            <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                6
                            </div>
                            <div className="text-xs text-gray-500 font-medium">Years</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                                200+
                            </div>
                            <div className="text-xs text-gray-500 font-medium">Projects</div>
                        </div>
                        <div className="text-center">
                            <div className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                                50+
                            </div>
                            <div className="text-xs text-gray-500 font-medium">Team</div>
                        </div>
                    </motion.div>
                </motion.div>
                <TimelineCarousel timelineCarouselData={timelineData} iconAchieve={achievementIcons}/>
            </div>
        </div>
    )
}

export default SectionIntro