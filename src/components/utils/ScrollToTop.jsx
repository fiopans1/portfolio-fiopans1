import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const previousPathname = useRef(pathname);
  const hasMounted = useRef(false);

  useEffect(() => {
    const isSamePage =
      hasMounted.current && previousPathname.current === pathname;

    previousPathname.current = pathname;
    hasMounted.current = true;

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

        target.scrollIntoView({
          behavior: isSamePage && !prefersReducedMotion ? "smooth" : "auto",
          block: "start",
        });
        return;
      }
    }

    window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return null;
}

export default ScrollToTop;
