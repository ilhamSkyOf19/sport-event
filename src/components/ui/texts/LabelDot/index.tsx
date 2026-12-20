import { Fragment, type FC } from "react";

type Props = {
  withLine?: boolean;
  firstText: {
    withSlash?: boolean;
    text: string[];
  };
  secondText: string;
};
const LabelDot: FC<Props> = ({ firstText, secondText, withLine }) => {
  return (
    <div className="gap-space-xs flex flex-row items-center justify-center">
      {withLine && <div className="bg-primary h-1 w-16" />}
      <div className="gap-space-xs flex flex-row items-center justify-start">
        {firstText.text.map((item, index) => (
          <Fragment key={index}>
            <span className="text-outline text-[0.7rem] font-bold tracking-widest uppercase">
              {item}
            </span>

            {firstText.withSlash &&
              (index + 1) % 1 === 0 &&
              index + 1 !== firstText.text.length && (
                <span className="text-outline text-md font-normal tracking-widest uppercase">
                  /
                </span>
              )}
          </Fragment>
        ))}
      </div>
      <div className="bg-outline h-1 w-1 rounded-full" />
      <span className="text-outline text-[0.7rem] font-bold tracking-widest uppercase">
        {secondText}
      </span>
    </div>
  );
};

export default LabelDot;
