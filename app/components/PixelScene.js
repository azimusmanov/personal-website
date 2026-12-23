"use client";
import { useEffect, useRef } from "react";
import { isStill, subscribe } from "@/app/lib/motion";
import { hudsonYards } from "@/app/scenes/hudson-yards";
import { lakefill } from "@/app/scenes/lakefill";

const FRAME = 1000 / 20;

// Each scene hears where the page put the things it has to work around.
const scenes = {
  lakefill: (W, H, px, box) => {
    const sign = box.querySelector(".signboard").getBoundingClientRect();
    const { left, top } = box.getBoundingClientRect();
    const ground = box.querySelector(".descent").getBoundingClientRect().bottom;
    return lakefill(W, H, { left: (sign.left - left) / px, top: (sign.top - top) / px, ground: (ground - top) / px });
  },
  hudsonYards: (W, H, px, box) => hudsonYards(W, H, { floor: H - box.querySelector(".bench").offsetHeight / px + 1 }),
};

// A small canvas scaled up with hard edges, filling its parent. It only runs
// while it's on screen.
export default function PixelScene({ name }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const box = canvas.parentElement;
    const g = canvas.getContext("2d");
    let draw = null;
    let size = "";
    let frame = 0;
    let last = 0;
    let time = 0;
    let visible = false;

    const tick = (now) => {
      frame = 0;
      const still = isStill();
      if (!still && now - last < FRAME - 4) return request();
      if (!still) time += Math.min((now - last) / 1000, 0.1);
      last = now;
      draw?.(g, time);
      if (!still) request();
    };
    function request() {
      if (!frame && visible) frame = requestAnimationFrame(tick);
    }

    const layout = () => {
      const { clientWidth, clientHeight } = box;
      const px = (clientWidth < 700 ? 3 : clientWidth > 1900 ? 6 : 5) - (name === "hudsonYards" ? 1 : 0);
      const next = `${clientWidth}x${clientHeight}`;
      if (next === size || !clientWidth) return;
      size = next;
      canvas.width = Math.ceil(clientWidth / px);
      canvas.height = Math.ceil(clientHeight / px);
      canvas.style.width = `${canvas.width * px}px`;
      canvas.style.height = `${canvas.height * px}px`;
      draw = scenes[name](canvas.width, canvas.height, px, box);
      draw(g, time);
    };

    const resized = new ResizeObserver(layout);
    resized.observe(box);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      request();
    });
    seen.observe(canvas);
    const unsubscribe = subscribe(request);
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      seen.disconnect();
      unsubscribe();
    };
  }, [name]);

  return <canvas ref={ref} className="pixels" aria-hidden="true" />;
}
