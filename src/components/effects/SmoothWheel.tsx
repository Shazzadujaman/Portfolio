'use client';

import { useEffect } from 'react';

/** Time in ms in which the page covers about two thirds of the way that is left */
const GLIDE = 85;

/** A box under the mouse, such as the message field, that can still scroll in this direction itself */
function scrollsItself(target: EventTarget | null, delta: number) {
  for (let box = target instanceof Element ? target : null; box && box !== document.body; box = box.parentElement) {
    const room = delta > 0 ? box.scrollHeight - box.clientHeight - box.scrollTop : box.scrollTop;
    if (room > 1 && /auto|scroll/.test(getComputedStyle(box).overflowY)) return true;
  }
  return false;
}

/**
 * A mouse wheel moves a page in jumps of 100 pixels. This turns the jumps into one even movement.
 * Touch screens, touchpads, the keyboard and links scroll evenly already and are left alone.
 */
export default function SmoothWheel() {
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let goal = 0;
    let position = 0;
    let last = 0;
    let previous = -1000;
    let isWheel = false;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const step = (now: number) => {
      // Something else moved the page, a link or the scrollbar for example: let it
      if (Math.abs(window.scrollY - position) > 2) return stop();

      const time = Math.max(0, Math.min(now - last, 50)); // the first frame can be dated before the wheel event
      position += (goal - position) * (1 - Math.exp(-time / GLIDE));
      last = now;
      if (Math.abs(goal - position) < 0.5) position = goal;
      window.scrollTo({ top: position, behavior: 'instant' });
      frame = position === goal ? 0 : requestAnimationFrame(step);
    };

    const onWheel = (event: WheelEvent) => {
      // A wheel starts with a whole notch, a touchpad with a few pixels. What starts a movement decides for all of it.
      if (event.timeStamp - previous > 200) isWheel = event.deltaMode !== 0 || Math.abs(event.deltaY) >= 30;
      previous = event.timeStamp;
      if (!isWheel || !event.deltaY || event.ctrlKey || event.shiftKey || event.defaultPrevented || calm.matches) return;
      if (scrollsItself(event.target, event.deltaY)) return;

      event.preventDefault();
      if (!frame) {
        goal = position = window.scrollY;
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
      const delta = event.deltaY * (event.deltaMode === 1 ? 33 : event.deltaMode === 2 ? window.innerHeight : 1);
      const end = document.documentElement.scrollHeight - window.innerHeight;
      goal = Math.max(0, Math.min(end, goal + delta));
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', stop);
    window.addEventListener('pointerdown', stop);

    return () => {
      stop();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', stop);
      window.removeEventListener('pointerdown', stop);
    };
  }, []);

  return null;
}
