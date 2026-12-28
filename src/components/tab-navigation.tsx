import type { KeyboardEvent, ReactNode } from "react";

// Auth and table tabs both follow their visual order, including on an RTL page.
export function handleTabNavigation(event: KeyboardEvent<HTMLDivElement>) {
  const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const current = tabs.findIndex((tab) => tab === event.target);
  if (current === -1) return;
  const step = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
  let index: number;
  switch (event.key) {
    case "ArrowRight": index = current + step; break;
    case "ArrowLeft": index = current - step; break;
    case "Home": index = 0; break;
    case "End": index = tabs.length - 1; break;
    default: return;
  }
  event.preventDefault();
  const next = tabs[(index + tabs.length) % tabs.length];
  next.focus();
  next.click();
}

type TabPanelProps = {
  active: boolean;
  children: ReactNode;
  className?: string;
  group: string;
  name: string;
};

// Keep each aria-controls target mounted without mounting inactive forms or room subscriptions.
export function TabPanel({ active, children, className, group, name }: TabPanelProps) {
  return (
    <div
      aria-labelledby={`${group}-tab-${name}`}
      className={active ? className : undefined}
      hidden={!active}
      id={`${group}-panel-${name}`}
      role="tabpanel"
    >
      {active ? children : null}
    </div>
  );
}
