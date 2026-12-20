import type { FC } from "react";

type Props = {
  label: string;
};
const Label: FC<Props> = ({ label }) => {
  return (
    <p className="px-space-sm bg-primary text-surface rounded-xs py-1.5 text-xs font-bold uppercase">
      {label}
    </p>
  );
};

export default Label;
