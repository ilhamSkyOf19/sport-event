import { useEffect, useState } from "react";

export interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// Utility untuk menghitung countdown
export const getCountdown = (targetDate: string | Date): Countdown => {
  const difference = Math.max(new Date(targetDate).getTime() - Date.now(), 0);

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
};

// Custom hook countdown
const useCountDownComponent = (params: {
  targetDate: string | Date;
}): Countdown => {
  const { targetDate } = params;

  const [count, setCount] = useState<Countdown>(() => getCountdown(targetDate));

  useEffect(() => {
    const updateCount = () => {
      setCount(getCountdown(targetDate));
    };

    updateCount();

    const interval = setInterval(updateCount, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return count;
};

export default useCountDownComponent;
