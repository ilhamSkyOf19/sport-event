import { useState } from "react";

const useNavbar = () => {
  const [isShowMenu, setIsShowMenu] = useState<boolean>(false);

  //   handle toogle
  const handleToogleNavbar = () => {
    setIsShowMenu((prev) => !prev);
  };

  return {
    isShowMenu,
    handleToogleNavbar,
  };
};

export default useNavbar;
