import { useRef, useState, useEffect, useCallback } from "react";

const MORE_BUTTON_WIDTH = 100;

export function useNavOverflow(itemCount: number, childOffset: number = 0) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const itemWidths = useRef<number[]>([]);
  const [visibleCount, setVisibleCount] = useState(itemCount);

  const captureWidths = useCallback(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const menuBar = wrapper.querySelector(
      ".cds--header__menu-bar"
    ) as HTMLElement | null;
    if (!menuBar) return;

    const children = Array.from(menuBar.children) as HTMLElement[];
    if (children.length === 0) return;

    const navChildren = children.slice(childOffset);
    if (navChildren.length >= itemCount) {
      itemWidths.current = navChildren
        .slice(0, itemCount)
        .map((el) => el.offsetWidth);
    }
  }, [itemCount, childOffset]);

  const computeVisible = useCallback(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || itemCount === 0 || itemWidths.current.length === 0) {
      setVisibleCount(itemCount);
      return;
    }

    const menuBar = wrapper.querySelector(
      ".cds--header__menu-bar"
    ) as HTMLElement | null;
    if (!menuBar) {
      setVisibleCount(itemCount);
      return;
    }

    let availableWidth = menuBar.clientWidth;

    if (availableWidth <= 0) {
      setVisibleCount(itemCount);
      return;
    }

    // Reserve space for non-nav children (e.g. admin link)
    const allChildren = Array.from(menuBar.children) as HTMLElement[];
    for (let i = 0; i < childOffset && i < allChildren.length; i++) {
      availableWidth -= allChildren[i].offsetWidth;
    }

    // First pass: check if everything fits
    let totalWidth = 0;
    for (let i = 0; i < itemWidths.current.length; i++) {
      totalWidth += itemWidths.current[i];
    }
    if (totalWidth <= availableWidth) {
      setVisibleCount(itemCount);
      return;
    }

    // Second pass: fit as many as possible, reserving space for "More"
    let usedWidth = 0;
    let fitCount = 0;
    for (let i = 0; i < itemWidths.current.length; i++) {
      if (usedWidth + itemWidths.current[i] + MORE_BUTTON_WIDTH <= availableWidth) {
        usedWidth += itemWidths.current[i];
        fitCount++;
      } else {
        break;
      }
    }

    setVisibleCount(fitCount);
  }, [itemCount, childOffset]);

  useEffect(() => {
    setVisibleCount(itemCount);
  }, [itemCount]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const raf = requestAnimationFrame(() => {
      captureWidths();
      computeVisible();
    });

    const observer = new ResizeObserver(() => {
      computeVisible();
    });
    observer.observe(wrapper);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [captureWidths, computeVisible]);

  return { wrapperRef, visibleCount };
}
