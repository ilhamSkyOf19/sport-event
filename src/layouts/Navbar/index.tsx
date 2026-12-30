import { Menu, X } from "lucide-react";
import useNavbar from "./useNavbar";
import ComponentMenu from "./Menu";
const Navbar = () => {
  const { isShowMenu, handleToogleNavbar } = useNavbar();

  return (
    <nav className="bg-surface px-space-sm border-outline fixed top-0 left-0 z-50 flex h-20 w-full flex-row items-center justify-between border-b md:grid md:grid-cols-3">
      <div className="flex flex-2 flex-col items-start justify-start md:col-span-1 md:flex-auto">
        <h1 className="font-instrument-sans text-md leading-4 font-bold uppercase">
          metro sport event
        </h1>
        <span className="text-gray-text text-[0.7rem] font-bold uppercase">
          dispora kota metro
        </span>
      </div>

      {/* bars */}
      <div className="gap-space-sm flex flex-1 flex-row items-center justify-end md:hidden">
        <p className="px-space-sm font-instrument-sans flex h-9 items-center justify-center rounded-sm border border-amber-600 bg-amber-100 text-sm font-semibold text-amber-600">
          Simulasi
        </p>
        <button
          type="button"
          className="p-space-sm border-outline flex items-center justify-center rounded-sm border transition-transform duration-200 ease-in-out hover:scale-90 active:scale-90"
          onClick={() => handleToogleNavbar()}
          aria-label={isShowMenu ? "Tutup menu" : "Buka menu"}
          aria-expanded={isShowMenu}
        >
          <Menu
            size={20}
            className={`absolute transition-all duration-300 ease-in-out ${
              isShowMenu
                ? "scale-50 rotate-180 opacity-0"
                : "scale-100 rotate-0 opacity-100"
            } `}
          />

          <X
            size={20}
            className={`absolute transition-all duration-300 ease-in-out ${
              isShowMenu
                ? "scale-100 rotate-0 opacity-100"
                : "scale-50 -rotate-180 opacity-0"
            } `}
          />
        </button>
      </div>

      {/* menu */}
      <ComponentMenu
        isShowNavbar={isShowMenu}
        handleToogleNavbar={handleToogleNavbar}
      />

      {/* button for >= tab */}
      <div className="gap-space-sm col-span-1 hidden items-center justify-end md:flex">
        <p className="px-space-sm font-instrument-sans flex h-9 items-center justify-center rounded-sm border border-amber-600 bg-amber-100 text-sm font-semibold text-amber-600">
          Simulasi
        </p>

        <button
          type="button"
          className="bg-primary px-space-sm flex h-9 items-center justify-center rounded-sm transition-transform duration-200 ease-in-out active:scale-95"
        >
          <span className="text-surface text-xs font-bold uppercase">
            daftar event
          </span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
