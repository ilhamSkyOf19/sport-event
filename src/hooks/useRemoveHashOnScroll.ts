import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const useRemoveHashOnScroll = () => {
  const { pathname, hash, search } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!hash) return;

    const targetId = decodeURIComponent(hash.slice(1));
    const targetElement = document.getElementById(targetId);

    if (!targetElement) return;

    let hasIntersected = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          hasIntersected = true;
          return;
        }

        if (hasIntersected) {
          navigate(
            {
              pathname,
              search,
            },
            { replace: true },
          );

          observer.disconnect();
        }
      },
      {
        rootMargin: "-100px 0px 0px 0px",
        threshold: 0,
      },
    );

    observer.observe(targetElement);

    return () => observer.disconnect();
  }, [pathname, hash, search, navigate]);
};

export default useRemoveHashOnScroll;
