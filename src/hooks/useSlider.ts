import { useCallback, useRef, useState } from "react";

const useSlider = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -400 : 400,
      behavior: "smooth",
    });
  };

  const handleScrollTracking = useCallback(() => {
    if (!scrollRef.current) return;

    const container = scrollRef.current;
    const items = container.children;

    let closestIndex = 0;
    let closestDistance = Infinity;

    Array.from(items).forEach((item, index) => {
      const element = item as HTMLElement;

      const distance = Math.abs(element.offsetLeft - container.scrollLeft);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex(closestIndex);
  }, []);

  return {
    handleScroll,
    handleScrollTracking,
    scrollRef,
    activeIndex,
  };
};

export default useSlider;
