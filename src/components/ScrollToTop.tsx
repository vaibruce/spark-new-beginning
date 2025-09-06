import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash, search } = useLocation();

  useEffect(() => {
    // If there is no hash, scroll to the top of the page instantly.
    // This handles navigation to new pages or changes in search parameters.
    if (!hash) {
      window.scrollTo(0, 0);
    } 
    // If there is a hash, we need to scroll to the corresponding element.
    else {
      // We use a timeout to give the page a moment to render the
      // element, especially when navigating from a different route.
      const timer = setTimeout(() => {
        const element = document.getElementById(hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);

      // It's good practice to clear the timeout if the component unmounts
      // or if the effect re-runs before the timeout completes.
      return () => clearTimeout(timer);
    }
  }, [pathname, hash, search]); // Added 'search' to the dependency array.

  return null;
};

export default ScrollToTop;