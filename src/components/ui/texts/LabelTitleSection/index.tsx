import type { FC } from "react";

type Props = {
  label: string;
  title: string;
};
const LabelTitleSection: FC<Props> = ({ label, title }) => {
  return (
    <div className="gap-space-xs flex w-full flex-col items-start justify-start">
      <span className="text-primary text-xs font-bold tracking-wider uppercase">
        {label}
      </span>
      <span className="font-instrument-sans text-3xl font-extrabold uppercase">
        {title}
      </span>
    </div>
  );
};

export default LabelTitleSection;
