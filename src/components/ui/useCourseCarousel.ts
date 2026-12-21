import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";

function cardStep(list: HTMLUListElement) {
  const first = list.firstElementChild;
  const second = first?.nextElementSibling;
  if (!first || !second) return list.clientWidth || 1;
  return second.getBoundingClientRect().left - first.getBoundingClientRect().left || 1;
}

export function useCourseCarousel() {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLUListElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; id: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const [edges, setEdges] = useState({ scrollable: false, left: false, right: false, index: 0, last: 0 });

  const measure = useCallback(() => {
    const list = listRef.current;
    const rail = railRef.current;
    if (!list || !rail) return;
    const max = list.scrollWidth - list.clientWidth;
    const step = cardStep(list);
    const last = Math.round(max / step);
    const next = {
      index: Math.max(0, Math.min(last, Math.round(list.scrollLeft / step))),
      last,
      scrollable: list.scrollWidth > rail.clientWidth + 4,
      left: list.scrollLeft > 4,
      right: max - list.scrollLeft > 4,
    };
    setEdges((current) =>
      current.scrollable === next.scrollable && current.left === next.left && current.right === next.right &&
      current.index === next.index && current.last === next.last
        ? current
        : next,
    );
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    for (const child of list.children) observer.observe(child);
    list.addEventListener("scroll", measure, { passive: true });
    list.addEventListener("scrollend", measure);
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", measure);
      list.removeEventListener("scrollend", measure);
    };
  }, [measure]);

  const scrollToCard = (index: number) => {
    const list = listRef.current;
    if (!list) return;
    list.scrollTo({
      left: index * cardStep(list),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const scrollByCard = (direction: number) => {
    const list = listRef.current;
    list?.scrollBy({ left: direction * cardStep(list), behavior: reduce ? "auto" : "smooth" });
  };

  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType === "touch" || event.button !== 0) return;
    dragged.current = false;
    drag.current = {
      x: event.clientX,
      left: event.currentTarget.scrollLeft,
      id: event.pointerId,
      moved: false,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    if (event.buttons === 0) {
      endDrag(event);
      return;
    }
    const delta = event.clientX - current.x;
    if (!current.moved) {
      if (Math.abs(delta) < 6) return;
      current.moved = true;
      dragged.current = true;
      event.currentTarget.classList.add("is-dragging");
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    event.currentTarget.scrollLeft = current.left - delta;
  };

  const endDrag = (event: PointerEvent<HTMLUListElement>) => {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    event.currentTarget.classList.remove("is-dragging");
    measure();
  };

  const listProps = {
    ref: listRef,
    onPointerDown,
    onPointerMove,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onLostPointerCapture: endDrag,
    onPointerLeave(event: PointerEvent<HTMLUListElement>) {
      if (!drag.current?.moved) endDrag(event);
    },
    onClickCapture(event: MouseEvent<HTMLUListElement>) {
      if (!dragged.current) return;
      event.preventDefault();
      event.stopPropagation();
      dragged.current = false;
    },
  };

  return { railRef, listProps, edges, scrollByCard, scrollToCard };
}
