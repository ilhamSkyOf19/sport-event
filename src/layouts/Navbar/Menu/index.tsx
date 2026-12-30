import type { FC } from "react";
import { Link } from "react-router-dom";
import useMenu from "./useMenu";
import { cn } from "../../../utils/cn";

const navigation: { link: string; label: string }[] = [
  {
    link: "/",
    label: "Beranda",
  },
  {
    link: "/event",
    label: "Event",
  },
  {
    link: "/tentang-kami",
    label: "Tentang Kami",
  },
];

type Props = {
  isShowNavbar: boolean;
  handleToogleNavbar: () => void;
};
const ComponentMenu: FC<Props> = ({ isShowNavbar, handleToogleNavbar }) => {
  const { currentPathname } = useMenu();
  return (
    <>
      {/* FOR <= MOBILE */}
      <div
        className={`bg-surface p-space-sm gap-space-sm absolute top-full left-0 flex w-full flex-col items-center justify-start transition-all duration-300 ease-in-out md:hidden ${
          isShowNavbar
            ? "border-outline visible translate-y-px border-b opacity-100"
            : "invisible -translate-y-3 opacity-0"
        } `}
      >
        <div className="gap-space-xs flex w-full flex-col items-center justify-start">
          {navigation.map((item, index) => (
            <Link
              key={index}
              to={item.link}
              className={"py-space-xs border-outline w-full border-b"}
              onClick={() => handleToogleNavbar()}
            >
              <span
                className={cn(
                  "text-sm font-bold",
                  (item.link === "/"
                    ? currentPathname === "/"
                    : currentPathname.startsWith(item.link)) && "text-primary",
                )}
              >
                {item.label}
              </span>
            </Link>
          ))}
        </div>

        {/* button */}
        <button
          type="button"
          className="bg-primary h-11 w-full rounded-sm transition-transform duration-200 ease-in-out active:scale-95"
        >
          <span className="text-surface text-xs font-bold uppercase">
            daftar event
          </span>
        </button>
      </div>

      {/* FOR >= TAB */}
      <div className="md:gap-space-sm lg:gap-space-md col-span-1 hidden h-full flex-row items-center justify-center md:flex">
        {navigation.map((item, index) => {
          const isCurrentPathname: boolean =
            item.link === "/"
              ? currentPathname === "/"
              : currentPathname.startsWith(item.link);
          return (
            <Link
              key={index}
              to={item.link}
              className={cn(
                "group before:bg-primary relative before:absolute before:-bottom-1 before:h-0.5 before:w-full before:scale-0 before:transition-transform before:duration-200 before:ease-in-out",
                isCurrentPathname && "before:scale-100",
              )}
            >
              <span
                className={cn(
                  "transition-color lg:text-md text-sm font-bold duration-200 ease-in-out",
                  isCurrentPathname
                    ? "text-primary"
                    : "group-hover:text-primary",
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
};

export default ComponentMenu;
