import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const jump = () => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ block: "start" });
      };
      jump();
      const timer = window.setTimeout(jump, 50);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
