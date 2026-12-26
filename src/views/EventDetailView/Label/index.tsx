import type { FC } from "react";

type Props = {
  label: string;
  title: string;
};
const Label: FC<Props> = ({ label, title }) => {
  return (
    <div className="flex w-full flex-col items-start justify-start">
      <span className="text-primary text-xs font-bold tracking-wider uppercase">
        {label}
      </span>
      <span className="font-instrument-sans text-3xl font-extrabold uppercase">
        {title}
      </span>
    </div>
  );
};

export default Label;
