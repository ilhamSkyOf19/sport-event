import { Fragment, type FC } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRightIcon } from "lucide-react";

type Props = {
  navigation: { label: string; link: string }[];
};

const BreadCrumbs: FC<Props> = ({ navigation }) => {
  const currentPathname = useLocation().pathname;

  return (
    <div className="gap-space-xs flex w-full flex-row flex-wrap items-center justify-start">
      {navigation.map((item, index) => {
        const isActive = item.link === currentPathname;
        return (
          <Fragment key={index}>
            {isActive ? (
              <span className={"text-surface text-sm font-bold"}>
                {item.label}
              </span>
            ) : (
              <Link
                to={item.link}
                className={
                  "text-outline hover:text-primary text-sm transition-colors duration-200 ease-in-out"
                }
              >
                {item.label}
              </Link>
            )}

            {navigation.length > 1 &&
              index + 1 !== navigation.length &&
              (index + 1) % 1 === 0 && (
                <ChevronRightIcon className="text-outline" size={16} />
              )}
          </Fragment>
        );
      })}
    </div>
  );
};

export default BreadCrumbs;
