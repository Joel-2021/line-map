"use client";

import { cn } from "@/utils/utils";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  MotionValue,
  useSpring,
  useVelocity,
  useMotionValueEvent
} from "motion/react";
import { useRef } from "react";

const LineMap = () => {
  const { scrollYProgress } = useScroll();
  const top = useTransform(scrollYProgress, [0, 1], ["0%", "99.5%"]);
  const velocity = useVelocity(scrollYProgress);
  const mouseY = useMotionValue(Infinity);

  useMotionValueEvent(velocity, "change", (latest) => console.log("scroll velocity", latest));
  return (
    <div className="w-full px-8 fixed left-0 top-1/2 transform -translate-y-1/2 pointer-events-none">
      <motion.div
        className="w-15 flex flex-col start gap-2 pointer-events-auto z-10 relative"
        onMouseMove={(e) => mouseY.set(e.clientY)}
        onMouseLeave={() => mouseY.set(Infinity)}
      >
        {Array.from({ length: 37 }).map((_, index) => (
          <Bar key={index} isLonger={index % 6 === 0} mouseY={mouseY} />
        ))}
      </motion.div>
              <motion.div
          className="w-screen h-0.5 bg-orange-500 absolute left-9"
          style={{ top: top }}
        >
          <div className="-left-3 absolute top-1/2 transform -translate-y-1/2 border-solid border-l-orange-500 border-l-6 border-y-transparent border-y-6 border-r-0"></div>
          <div className="absolute right-1/10 h-6 w-24 bg-orange-500 text-xs text-white  flex items-center justify-center font-medium ">
            REGISTER NOW
          </div>
        </motion.div>{" "}
    </div>
  );
};

export default LineMap;

export const Bar = ({
  isLonger,
  mouseY,
}: {
  isLonger?: boolean;
  mouseY: MotionValue<number>;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  let distance = useTransform(mouseY, (latest) => {
    if (!ref.current) return 9999;
    const bounds = ref.current.getBoundingClientRect() ?? { y: 0, height: 0 };
    return latest - bounds.y - bounds.height / 2;
  });

  const width = useSpring(
    useTransform(
      distance,
      [-50, 0, 50],
      isLonger ? [32, 80, 32] : [24, 60, 24],
    ),
  );

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      className={cn(
        "h-0.5 w-6 bg-[#8f8f8f]",
        isLonger && " bg-neutral-600 w-8",
      )}
    ></motion.div>
  );
};
