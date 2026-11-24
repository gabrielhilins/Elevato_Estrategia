"use client";

import { useCallback, useRef, useState, type PointerEvent, type RefObject } from "react";

interface UseMouseDragScrollOptions {
  trackRef: RefObject<HTMLDivElement | null>;
  itemRefs: RefObject<(HTMLDivElement | null)[]>;
  onSelectClosest: (index: number) => void;
  dragThresholdPx?: number;
}

/**
 * Hook para drag-to-scroll fluido apenas com mouse (pointerType === "mouse"),
 * preservando o scroll touch nativo e snap-mandatory no mobile/tablet.
 */
export function useMouseDragScroll({
  trackRef,
  itemRefs,
  onSelectClosest,
  dragThresholdPx = 6,
}: UseMouseDragScrollOptions) {
  const [isDragging, setIsDragging] = useState(false);
  const dragStartXRef = useRef<number | null>(null);
  const scrollStartXRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);

  const findClosestIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;

    const center = track.scrollLeft + track.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    itemRefs.current.forEach((item, index) => {
      if (!item) return;
      const itemCenter = item.offsetLeft + item.clientWidth / 2;
      const distance = Math.abs(center - itemCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    return closestIndex;
  }, [itemRefs, trackRef]);

  const handlePointerDown = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      const track = trackRef.current;
      if (!track) return;

      dragStartXRef.current = event.clientX;
      scrollStartXRef.current = track.scrollLeft;
      isDraggingRef.current = false;
    },
    [trackRef],
  );

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (event.pointerType !== "mouse" || dragStartXRef.current === null) return;
      const track = trackRef.current;
      if (!track) return;

      const deltaX = event.clientX - dragStartXRef.current;
      if (!isDraggingRef.current && Math.abs(deltaX) > dragThresholdPx) {
        isDraggingRef.current = true;
        setIsDragging(true);
        try {
          track.setPointerCapture?.(event.pointerId);
        } catch {
          // ignora caso o elemento não suporte pointer capture
        }
      }

      if (isDraggingRef.current) {
        track.scrollLeft = scrollStartXRef.current - deltaX;
      }
    },
    [dragThresholdPx, trackRef],
  );

  const finishDrag = useCallback(
    (event?: PointerEvent<HTMLDivElement>) => {
      if (event && event.pointerType !== "mouse") return;
      const wasDragging = isDraggingRef.current;

      if (event && wasDragging) {
        try {
          trackRef.current?.releasePointerCapture?.(event.pointerId);
        } catch {
          // ignora
        }
      }

      dragStartXRef.current = null;
      isDraggingRef.current = false;
      setIsDragging(false);

      if (wasDragging) {
        onSelectClosest(findClosestIndex());
      }
    },
    [findClosestIndex, onSelectClosest, trackRef],
  );

  return {
    isDragging,
    isDraggingRef,
    findClosestIndex,
    pointerHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: finishDrag,
      onPointerCancel: finishDrag,
      onPointerLeave: () => finishDrag(),
    },
  };
}
