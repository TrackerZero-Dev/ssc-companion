import { useState, useEffect, useCallback, RefObject } from 'react';

export interface DropdownPositionOptions {
  desiredHeight?: number;
  minHeight?: number;
  margin?: number;
}

export function useDropdownPosition(
  triggerRef: RefObject<HTMLElement | null>,
  isOpen: boolean,
  options?: DropdownPositionOptions
) {
  const desiredHeight = options?.desiredHeight ?? 280;
  const minHeight = options?.minHeight ?? 130;
  const margin = options?.margin ?? 10;

  const [placement, setPlacement] = useState<'bottom' | 'top'>('bottom');
  const [maxHeight, setMaxHeight] = useState<number>(desiredHeight);

  const calculatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    // Direct viewport space
    const spaceBelowViewport = viewportHeight - rect.bottom - margin;
    const spaceAboveViewport = rect.top - margin;

    // Check if within any scrolling parent (like modal dialog or overflow container)
    let containerSpaceBelow = spaceBelowViewport;
    let containerSpaceAbove = spaceAboveViewport;

    let parent = triggerRef.current.parentElement;
    while (parent && parent !== document.body) {
      const style = window.getComputedStyle(parent);
      const isScrollable =
        style.overflowY === 'auto' ||
        style.overflowY === 'scroll' ||
        style.overflow === 'auto' ||
        style.overflow === 'scroll';

      if (isScrollable) {
        const parentRect = parent.getBoundingClientRect();
        containerSpaceBelow = Math.min(containerSpaceBelow, parentRect.bottom - rect.bottom - margin);
        containerSpaceAbove = Math.min(containerSpaceAbove, rect.top - parentRect.top - margin);
        break;
      }
      parent = parent.parentElement;
    }

    const effectiveBelow = Math.max(0, Math.min(spaceBelowViewport, containerSpaceBelow));
    const effectiveAbove = Math.max(0, Math.min(spaceAboveViewport, containerSpaceAbove));

    // If space below is insufficient (< desiredHeight) AND space above offers more space, flip upwards
    if (effectiveBelow < desiredHeight && effectiveAbove > effectiveBelow) {
      setPlacement('top');
      setMaxHeight(Math.max(minHeight, Math.min(desiredHeight, effectiveAbove)));
    } else {
      setPlacement('bottom');
      setMaxHeight(Math.max(minHeight, Math.min(desiredHeight, effectiveBelow)));
    }
  }, [triggerRef, desiredHeight, minHeight, margin]);

  useEffect(() => {
    if (!isOpen) return;

    calculatePosition();

    const handleResize = () => calculatePosition();
    const handleScroll = () => calculatePosition();

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, true);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [isOpen, calculatePosition]);

  return { placement, maxHeight, recalculate: calculatePosition };
}
