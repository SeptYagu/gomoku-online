"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore, type MouseEvent } from "react";
import { Check, ChevronDown, Globe2 } from "lucide-react";
import { dictionaries } from "@/i18n/dictionaries";
import { getDirection, type Locale, locales } from "@/i18n/config";
import { computeLocaleSwitchHref } from "@/lib/locale-navigation";

type LocaleSwitcherProps = {
  currentLocale: Locale;
  label: string;
};

const localeStorageKey = "gomoku-locale";
const localeCookieMaxAgeSeconds = 60 * 60 * 24 * 365;

function subscribeToSearch(): () => void {
  return () => {};
}

function getClientSearchSnapshot(): string {
  return typeof window === "undefined" ? "" : window.location.search;
}

function getServerSearchSnapshot(): string {
  return "";
}

export function LocaleSwitcher({ currentLocale, label }: LocaleSwitcherProps) {
  const pathname = usePathname() ?? `/${currentLocale}`;
  const router = useRouter();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const clientSearch = useSyncExternalStore(
    subscribeToSearch,
    getClientSearchSnapshot,
    getServerSearchSnapshot
  );

  useEffect(() => {
    persistLocale(currentLocale);
    function dismiss(event: Event) {
      const menu = menuRef.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    }

    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [currentLocale]);

  function closeMenu() {
    const menu = menuRef.current;
    if (menu?.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus({ preventScroll: true });
    }
  }

  function handleLocaleClick(e: MouseEvent<HTMLAnchorElement>, targetLocale: Locale, targetHref: string) {
    closeMenu();
    persistLocale(targetLocale);
    const liveTargetHref = computeLocaleSwitchHref(pathname, window.location.search, targetLocale);
    if (liveTargetHref !== targetHref) {
      e.preventDefault();
      router.push(liveTargetHref);
    }
  }

  return (
    <details
      className="locale-switcher"
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.preventDefault();
          closeMenu();
        }
      }}
      ref={menuRef}
    >
      <summary aria-label={`${label} · ${dictionaries[currentLocale].localeName}`} title={label}>
        <Globe2 aria-hidden="true" focusable={false} />
        <span>{dictionaries[currentLocale].localeName}</span>
        <ChevronDown aria-hidden="true" focusable={false} />
      </summary>
      <nav className="locale-links" aria-label={label}>
        {locales.map((locale) => {
          const targetHref = computeLocaleSwitchHref(pathname, clientSearch, locale);
          return (
            <Link
              aria-current={locale === currentLocale ? "page" : undefined}
              href={targetHref}
              key={locale}
              lang={locale}
              onClick={(event) => handleLocaleClick(event, locale, targetHref)}
            >
              <span dir={getDirection(locale)}>{dictionaries[locale].localeName}</span>
              {locale === currentLocale && <Check aria-hidden="true" />}
            </Link>
          );
        })}
      </nav>
    </details>
  );
}

function persistLocale(locale: Locale) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(localeStorageKey, locale);
  document.cookie = [
    `${localeStorageKey}=${encodeURIComponent(locale)}`,
    `Max-Age=${localeCookieMaxAgeSeconds}`,
    "Path=/",
    "SameSite=Lax"
  ].join("; ");
}
