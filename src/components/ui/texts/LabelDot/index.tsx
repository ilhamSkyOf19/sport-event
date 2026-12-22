import { Fragment, type FC } from "react";
import { cn } from "../../../../utils/cn";

type Props = {
  withLine?: boolean;
  firstText: {
    withSlash?: boolean;
    text: string[];
  };
  secondText: string[];
  customTextColor?: string;
  customColorDot?: string;
};
const LabelDot: FC<Props> = ({
  firstText,
  secondText,
  withLine,
  customTextColor = "text-outline",
  customColorDot = "bg-outline",
}) => {
  return (
    <div className="gap-space-xs flex flex-row items-center justify-center">
      {withLine && <div className="bg-primary h-1 w-16" />}
      <div className="gap-space-xs flex flex-row items-center justify-start">
        {firstText.text.map((item, index) => (
          <Fragment key={index}>
            <span
              className={cn(
                "text-[0.7rem] font-bold tracking-widest uppercase",
                customTextColor,
              )}
            >
              {item}
            </span>

            {firstText.withSlash &&
              (index + 1) % 1 === 0 &&
              index + 1 !== firstText.text.length && (
                <span
                  className={cn(
                    "text-md font-normal tracking-widest uppercase",
                    customTextColor,
                  )}
                >
                  /
                </span>
              )}
          </Fragment>
        ))}
      </div>
      <div className={cn("h-1 w-1 rounded-full", customColorDot)} />
      {secondText.map((item, index) => (
        <span
          key={index}
          className={cn(
            "text-[0.7rem] font-bold tracking-widest uppercase",
            customTextColor,
          )}
        >
          {item}
        </span>
      ))}
    </div>
  );
};

export default LabelDot;
