"use client";

import { useEffect, useRef } from "react";

// Follow the newest item until the reader scrolls up. Only the log moves, so the
// board stays under the next touch. Never scroll past an available replay action.
export function useFollowLatest<T extends HTMLElement>(lastItem: string | number | undefined, showActions = false) {
  const list = useRef<T>(null);
  const following = useRef(true);
  const followedItem = showActions ? undefined : lastItem;

  useEffect(() => {
    const element = list.current;
    if (!element || followedItem === undefined) {
      following.current = true;
      if (element && showActions) element.scrollTop = 0;
      return;
    }

    const rememberScroll = () => {
      following.current = element.scrollHeight - element.scrollTop - element.clientHeight <= 2;
    };

    const follow = () => {
      if (following.current) element.scrollTop = element.scrollHeight;
    };

    follow();
    element.addEventListener("scroll", rememberScroll);
    const observer = new ResizeObserver(follow);
    observer.observe(element);
    return () => {
      element.removeEventListener("scroll", rememberScroll);
      observer.disconnect();
    };
  }, [followedItem, showActions]);

  return list;
}
