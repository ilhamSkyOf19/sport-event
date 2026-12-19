import React from "react";
import { useLocation } from "react-router-dom";

const useMenu = () => {
  const currentPathname = useLocation().pathname;

  return { currentPathname };
};

export default useMenu;
