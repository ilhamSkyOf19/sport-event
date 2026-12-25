import type { FC } from "react";
import useCountDownComponent from "./useCountDownComponent";

type CountdownComponentProps = {
  targetDate: Date;
};
const CountDownComponent: FC<CountdownComponentProps> = ({ targetDate }) => {
  const { days, hours, minutes, seconds } = useCountDownComponent({
    targetDate,
  });
  return (
    <div className="gap-space-xs flex w-full flex-col items-start justify-start">
      <span className="text-outline text-xs font-extrabold tracking-wider uppercase">
        menuju hari pelaksanaan
      </span>

      <div className="gap-space-xs grid h-20 w-full grid-cols-4 md:grid-cols-7 lg:grid-cols-5">
        <div className="bg-secondary-dark border-outline-dark gap-space-xs col-span-1 flex h-full flex-col items-center justify-center rounded-md border">
          <span className="font-source-code-pro text-surface text-2xl font-bold">
            {days}
          </span>
          <span className="font-instrument-sans text-outline text-xs font-bold uppercase">
            hari
          </span>
        </div>
        <div className="bg-secondary-dark border-outline-dark gap-space-xs col-span-1 flex h-full flex-col items-center justify-center rounded-md border">
          <span className="font-source-code-pro text-surface text-2xl font-bold">
            {hours}
          </span>
          <span className="font-instrument-sans text-outline text-xs font-bold uppercase">
            jam
          </span>
        </div>
        <div className="bg-secondary-dark border-outline-dark gap-space-xs col-span-1 flex h-full flex-col items-center justify-center rounded-md border">
          <span className="font-source-code-pro text-surface text-2xl font-bold">
            {minutes}
          </span>
          <span className="font-instrument-sans text-outline text-xs font-bold uppercase">
            menit
          </span>
        </div>
        <div className="bg-secondary-dark border-outline-dark gap-space-xs col-span-1 flex h-full flex-col items-center justify-center rounded-md border">
          <span className="font-source-code-pro text-primary text-2xl font-bold">
            {seconds}
          </span>
          <span className="font-instrument-sans text-outline text-xs font-bold uppercase">
            detik
          </span>
        </div>
      </div>
    </div>
  );
};

export default CountDownComponent;
