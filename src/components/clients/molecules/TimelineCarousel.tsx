import {useEffect, useState} from "react";
import {AnimatePresence, useAnimationFrame, useMotionValue, useSpring, motion} from "motion/react";
import {Check} from "lucide-react";

interface CarouselProps {
    id: number,
    year: string,
    title: string,
    description: string,
    milestone: string,
    icon: any,
    color: string,
    lightColor: string,
    achievements: string[]
}

interface TimelineCarouselProps {
    timelineCarouselData: CarouselProps[]
    iconAchieve: {
        [key: string]: any
    }
}

const TimelineCarousel = ({timelineCarouselData, iconAchieve}: TimelineCarouselProps) => {

    const [[page, direction], setPage] = useState<[number, number]>([0, 0]);
    const count = timelineCarouselData.length;
    const [isPaused, setIsPaused] = useState(false);
    const wrap = (i: number) => (i + count) % count;
    const next = () => {
        setIsPaused(true);
        setDirectionAndPage(wrap(page + 1), 1);
        pauseResume();
    }
    const prev = () => {
        setIsPaused(true);
        setDirectionAndPage(wrap(page - 1), -1);
        pauseResume();
    }
    const goTo = (idx: number) => {
        setIsPaused(true);
        setDirectionAndPage(idx, idx > page ? 1 : -1);
        pauseResume();
    }
    const progress = useMotionValue(0);
    const smooth = useSpring(progress, {stiffness: 100, damping: 20});
    const interval = 5000;

    useAnimationFrame((t) => {
        progress.set((t % interval) / interval);
    });

    function setDirectionAndPage(p: number, d: number) {
        setPage([p, d]);
    }

    function pauseResume() {
        setTimeout(() => setIsPaused(false), 3000);
    }

    useEffect(() => {
        if (!isPaused) {
            const timer = setInterval(() => setDirectionAndPage(wrap(page + 1), 1), 3000);
            return () => clearInterval(timer);
        }
    }, [isPaused, page, count]);

    const variants = {
        enter: (dir: number) => ({
            x: dir > 0 ? 300 : -300,
            opacity: 0
        }),
        center: {
            x: 0,
            opacity: 1,
            transition: {
                type: "spring" as const,
                stiffness: 300,
                damping: 30
            }
        },
        exit: (dir: number) => ({
            x: dir < 0 ? 300 : -300,
            opacity: 0,
            transition: {
                type: "spring" as const,
                stiffness: 300,
                damping: 30
            }
        })
    };

    const current = timelineCarouselData[page];

    return (
        <div className={"w-full"}>
            <div
                className="p-6 grid bg-white/100 border-amber-50 shadow-md backdrop-blur-sm rounded-3xl px-10">
                <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                        key={current.id}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        className={`col-start-1 row-start-1 inset-0 p-6 flex flex-col`}
                    >
                        {/* Hiển thị nội dung slide dù không dùng JSX children */}
                        <div className={"flex flex-col justify-center items-center"}>
                            <div
                                className={`text-4xl font-bold shadow-xs shadow-blue-400/100 text-shadow-amber-500 text-amber-50 px-6 py-4 border-2 rounded-4xl bg-gradient-to-br ${current.color}`}>
                                <h1>{current.year}</h1>
                            </div>
                            <motion.div
                                initial={{opacity: 0, scale: 0}}
                                animate={{opacity: 1, scale: 1}}
                                transition={{delay: 0.3}}
                                className={`mt-5 bg-gradient-to-br ${current.color} drop-shadow-lg relative z-10 px-8 py-3 rounded-4xl shadow-xs shadow-white text-shadow-white text-white border-2 border-amber-100`}>
                                <current.icon size={35}></current.icon>
                                {/* Animated ring */}
                                <div
                                    className="absolute inset-0 rounded-full border-4 border-white/100 animate-ping"></div>
                                {/* Orbiting dots */}
                                <div className="absolute inset-0 animate-spin" style={{animationDuration: "8s"}}>
                                    <div
                                        className="absolute -top-1 left-1/2 w-2 h-2 bg-yellow-200 rounded-4xl shadow-lg transform -translate-x-1/2"></div>
                                    <div
                                        className="absolute top-1/2 -right-1 w-1.5 h-1.5 bg-red-500 rounded-full shadow-lg transform -translate-y-1/2"></div>
                                </div>
                            </motion.div>
                            <div className="relative mb-4 mt-5">
                                <h2 className="text-4xl font-semibold italic text-gray-800 mb-2 relative">
                                    {current.title}
                                    {/* Decorative elements */}
                                    <div
                                        className="absolute -top-3 left-0 w-8 h-1 bg-gradient-to-r from-purple-400 to-transparent rounded-full"></div>
                                    <div
                                        className="absolute -bottom-1 right-0 w-12 h-0.5 bg-gradient-to-l from-blue-400 to-transparent rounded-full"></div>
                                </h2>
                            </div>

                            {/* Enhanced Milestone */}
                            <div className="relative mb-6">
                                <p
                                    className={`text-xl font-black bg-gradient-to-r ${current.color} bg-clip-text text-transparent relative inline-block`}>
                                    {current.milestone}
                                </p>
                                {/* Decorative underline */}
                                <div
                                    className={`absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-full h-1 bg-gradient-to-r ${current.color} opacity-30 rounded-full`}></div>
                            </div>

                            <div className="relative mb-8">
                                <div
                                    className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 shadow-lg">
                                    <p className="text-pink-700 text-sm italic leading-relaxed max-w-2xl mx-auto font-semibold relative">
                                        {current.description}
                                        {/* Quote decoration */}
                                        <span
                                            className="absolute -top-4 -left-4 text-4xl text-yellow-400 font-serif leading-none font-extrabold">"</span>
                                    </p>
                                </div>
                            </div>

                            <div
                                className={"flex justify-evenly items-center gap-5"}>
                                {current.achievements.map((achievement, index) => {
                                    const IconComponent = iconAchieve[achievement] || Check; // Default fallback: Check icon
                                    return (
                                        <div
                                            key={index}
                                            className={`shadow-white border border-gray-100 shadow-sm bg-gradient-to-r ${current.lightColor} rounded-4xl px-6 py-3 text-shadow-amber-100 text-gray-700 text-sm italic flex items-center`}
                                        >
                                            <IconComponent size={20} className="mr-2"/>
                                            {/* Icon hiển thị */}
                                            <span>{achievement}</span>
                                            {/* Text hiển thị */}
                                        </div>
                                    );
                                })}

                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Dots navigation */}
            <div className="flex justify-center mt-10">
                {timelineCarouselData.map((_, idx) => (
                    <motion.span
                        key={idx}
                        onClick={() => goTo(idx)}
                        className={`w-3 h-3 rounded-full mx-1 shadow-xl cursor-pointer ${idx === page ? `bg-gradient-to-r ${current.color}` : "bg-gray-400"}`}
                    />
                ))}
            </div>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="bg-gray-200 rounded-full mt-5 h-2 overflow-hidden shadow-inner"
            >
                <motion.div
                    className={`h-full bg-gradient-to-r ${current.color} rounded-full shadow-sm`}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                    }}
                />
            </motion.div>
        </div>
    )
}

export default TimelineCarousel