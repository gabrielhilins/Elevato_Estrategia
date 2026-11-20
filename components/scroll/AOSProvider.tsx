"use client";

import { useEffect } from "react";
import AOS from "aos";

export function AOSProvider() {
  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: "ease-out-cubic",
      once: false,
      mirror: true,
      offset: 70,
      debounceDelay: 50,
      throttleDelay: 99,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });

    const timer = window.setTimeout(() => {
      AOS.refresh();
    }, 350);

    const handleLoad = () => AOS.refresh();
    window.addEventListener("load", handleLoad);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  return null;
}
