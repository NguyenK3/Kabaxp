"use client";
import { useSpring, animated } from "@react-spring/web";
import { useInView } from "react-intersection-observer";

interface AnimatedNumberProps {
  value: number;
  duration?: number;
  className?: string;
}

export const AnimatedNumber = ({
  value,
  duration = 1000,
  className,
}: AnimatedNumberProps) => {
  const [ref, inView] = useInView({
    triggerOnce: true, // Only trigger once when it comes into view
    threshold: 0.5, // Trigger when 50% of the component is visible
  });

  const springProps = useSpring({
    from: { number: 0 },
    number: inView ? value : 0,
    config: { duration: duration },
  });

  return (
    <animated.span
      ref={ref}
      className={className}
    >
      {springProps.number.to((n) => Math.floor(n).toLocaleString())}
    </animated.span>
  );
};
