import { localizedPath, normalizePathname, t, type Language } from "~/i18n";

const navigationPaths = {
  home: "/",
  events: "/events",
  spots: "/spots",
  videos: "/videos",
  contact: "/contact",
  more: "/more",
};

type NavigationPage = keyof typeof navigationPaths;

const primaryPages = ["home", "events", "spots", "videos"] as const;
export const desktopPages = [...primaryPages, "contact"] as const;
export const mobilePages = [...primaryPages, "more"] as const;

export function getNavigation<Page extends NavigationPage>(lang: Language, pathname: string, pages: readonly Page[]) {
  const currentPath = normalizePathname(pathname);
  const { nav } = t(lang);

  return pages.map((page) => {
    const href = localizedPath(lang, navigationPaths[page]);
    const active = currentPath === href;
    const inSection =
      (page === "events" && currentPath.startsWith(`${href}/`)) ||
      (page === "more" && ["/contact", "/impressum", "/privacy-policy"].some(
        (path) => currentPath === localizedPath(lang, path),
      ));
    return { page, href, label: nav[page], active, inSection };
  });
}
