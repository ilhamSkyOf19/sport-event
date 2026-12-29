import type { FC } from "react";

type PropsLabelCount = {
  value: string;
  label: string;
};
const LabelCount: FC<PropsLabelCount> = ({ label, value }) => {
  return (
    <div className="text-surface border-primary pl-space-sm col-span-1 flex flex-col items-start justify-center border-l-3">
      <span className="font-instrument-sans text-3xl font-extrabold tracking-wider lg:text-5xl">
        {value}
      </span>
      <span className="text-outline text-xs font-bold uppercase">{label}</span>
    </div>
  );
};

export default LabelCount;
