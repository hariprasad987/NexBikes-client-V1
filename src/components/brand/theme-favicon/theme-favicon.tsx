"use client";

import { useEffect } from "react";

const lightIcon = "/favicons/admin-light.png";
const darkIcon = "/favicons/data-manager-dark.png";

export function ThemeFavicon() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const favicon = document.getElementById("nexbikes-theme-favicon") as HTMLLinkElement | null;
    if (!favicon) return;

    const updateFavicon = () => {
      const nextIcon = preference.matches ? darkIcon : lightIcon;
      if (favicon.getAttribute("href") !== nextIcon) favicon.setAttribute("href", nextIcon);
    };

    updateFavicon();
    preference.addEventListener("change", updateFavicon);
    return () => preference.removeEventListener("change", updateFavicon);
  }, []);

  return null;
}
