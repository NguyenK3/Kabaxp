import { useEffect, useState } from "react";
import {
  AnimatePresence,
  useAnimationFrame,
  useMotionValue,
  motion,
} from "motion/react";
import { Check } from "lucide-react";

interface CarouselProps {
  id: number;
  year: string;
  title: string;
  description: string;
  milestone: string;
  icon: any;
  color: string;
  lightColor: string;
  achievements: string[];
}

interface TimelineCarouselProps {
  timelineCarouselData: CarouselProps[];
  iconAchieve: {
    [key: string]: any;
  };
}

const TimelineCarousel = ({
  timelineCarouselData,
  iconAchieve,
}: TimelineCarouselProps) => {
  const [[page, direction], setPage] = useState<[number, number]>([0, 0]);
  const count = timelineCarouselData.length;
  const [isPaused, setIsPaused] = useState(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const wrap = (i: number) => (i + count) % count;
  // const next = () => {
  //   setIsPaused(true);
  //   setDirectionAndPage(wrap(page + 1), 1);
  //   pauseResume();
  // };
  // const prev = () => {
  //   setIsPaused(true);
  //   setDirectionAndPage(wrap(page - 1), -1);
  //   pauseResume();
  // };
  const goTo = (idx: number) => {
    setIsPaused(true);
    setDirectionAndPage(idx, idx > page ? 1 : -1);
    pauseResume();
  };
  const progress = useMotionValue(0);
  // const smooth = useSpring(progress, { stiffness: 100, damping: 20 });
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
      const timer = setInterval(
        () => setDirectionAndPage(wrap(page + 1), 1),
        3000
      );
      return () => clearInterval(timer);
    }
  }, [isPaused, page, count, wrap]);

  const variants = {
    // enter: (dir: number) => ({
    //   x: dir > 0 ? 300 : -300,
    //   opacity: 0,
    // }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 30,
      },
    },
    // exit: (dir: number) => ({
    //   x: dir < 0 ? 300 : -300,
    //   opacity: 0,
    //   transition: {
    //     types: "spring" as const,
    //     stiffness: 300,
    //     damping: 30,
    //   },
    // }),
  };

  const current = timelineCarouselData[page];

  return (
    <div className={"w-full"}>
      <div className="grid rounded-3xl border-amber-50 bg-white/100 p-6 px-10 shadow-md backdrop-blur-sm">
        <AnimatePresence
          initial={false}
          custom={direction}
        >
          <motion.div
            key={current.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            className={`inset-0 col-start-1 row-start-1 flex flex-col p-6`}
          >
            {/* Hiển thị nội dung slide dù không dùng JSX children */}
            <div className={"flex flex-col items-center justify-center"}>
              <div
                className={`shadow-xs text-shadow-amber-500 rounded-4xl border-2 bg-gradient-to-br px-6 py-4 text-4xl font-bold text-amber-50 shadow-blue-400/100 ${current.color}`}
              >
                <h1>{current.year}</h1>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className={`mt-5 bg-gradient-to-br ${current.color} rounded-4xl shadow-xs text-shadow-white relative z-10 border-2 border-amber-100 px-8 py-3 text-white shadow-white drop-shadow-lg`}
              >
                <current.icon size={35}></current.icon>
                {/* Animated ring */}
                <div className="absolute inset-0 animate-ping rounded-full border-4 border-white/100"></div>
                {/* Orbiting dots */}
                <div
                  className="absolute inset-0 animate-spin"
                  style={{ animationDuration: "8s" }}
                >
                  <div className="rounded-4xl absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 transform bg-yellow-200 shadow-lg"></div>
                  <div className="absolute -right-1 top-1/2 h-1.5 w-1.5 -translate-y-1/2 transform rounded-full bg-red-500 shadow-lg"></div>
                </div>
              </motion.div>
              <div className="relative mb-4 mt-5">
                <h2 className="relative mb-2 text-4xl font-semibold italic text-gray-800">
                  {current.title}
                  {/* Decorative elements */}
                  <div className="absolute -top-3 left-0 h-1 w-8 rounded-full bg-gradient-to-r from-purple-400 to-transparent"></div>
                  <div className="absolute -bottom-1 right-0 h-0.5 w-12 rounded-full bg-gradient-to-l from-blue-400 to-transparent"></div>
                </h2>
              </div>

              {/* Enhanced Milestone */}
              <div className="relative mb-6">
                <p
                  className={`bg-gradient-to-r text-xl font-black ${current.color} relative inline-block bg-clip-text text-transparent`}
                >
                  {current.milestone}
                </p>
                {/* Decorative underline */}
                <div
                  className={`absolute -bottom-2 left-1/2 h-1 w-full -translate-x-1/2 transform bg-gradient-to-r ${current.color} rounded-full opacity-30`}
                ></div>
              </div>

              <div className="relative mb-8">
                <div className="rounded-2xl border border-gray-100 bg-white/60 p-6 shadow-lg backdrop-blur-sm">
                  <p className="relative mx-auto max-w-2xl text-sm font-semibold italic leading-relaxed text-pink-700">
                    {current.description}
                    {/* Quote decoration */}
                    <span className="absolute -left-4 -top-4 font-serif text-4xl font-extrabold leading-none text-yellow-400">
                      "
                    </span>
                  </p>
                </div>
              </div>

              <div className={"flex items-center justify-evenly gap-5"}>
                {current.achievements.map((achievement, index) => {
                  const IconComponent = iconAchieve[achievement] || Check; // Default fallback: Check icon
                  return (
                    <div
                      key={index}
                      className={`border border-gray-100 bg-gradient-to-r shadow-sm shadow-white ${current.lightColor} rounded-4xl text-shadow-amber-100 flex items-center px-6 py-3 text-sm italic text-gray-700`}
                    >
                      <IconComponent
                        size={20}
                        className="mr-2"
                      />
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
      <div className="mt-10 flex justify-center">
        {timelineCarouselData.map((_, idx) => (
          <motion.span
            key={idx}
            onClick={() => goTo(idx)}
            className={`mx-1 h-3 w-3 cursor-pointer rounded-full shadow-xl ${idx === page ? `bg-gradient-to-r ${current.color}` : "bg-gray-400"}`}
          />
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-5 h-2 overflow-hidden rounded-full bg-gray-200 shadow-inner"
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
  );
};

export default TimelineCarousel;
