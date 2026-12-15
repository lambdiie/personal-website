"use client";

import { X } from "lucide-react";
import * as motion from "motion/react-client";
import Image from "next/image";
import { useCallback } from "react";
import { Rnd } from "react-rnd";
import Button from "@/components/ui/Button";
import { useWindowStore } from "@/store/window-store";

export default function Window({ id, appMeta }: WindowProps) {
  const z = useWindowStore((state) => state.order.indexOf(id) + 1);
  const close = useWindowStore((state) => state.close);
  const focus = useWindowStore((state) => state.focus);

  // Toggle pointer events on elements that may interfere with dragging
  const togglePointerEvents = useCallback((disable: boolean) => {
    const elements = document.querySelectorAll<HTMLElement>(
      "iframe, object, embed",
    );
    elements.forEach((el) => {
      el.style.pointerEvents = disable ? "none" : "auto";
    });
  }, []);

  return (
    <Rnd
      style={{ zIndex: z }}
      default={{
        x: appMeta.initialPosition.x,
        y: appMeta.initialPosition.y,
        width: appMeta.initialSize.w,
        height: appMeta.initialSize.h,
      }}
      minWidth={100}
      minheight={100}
      onDragStart={() => togglePointerEvents(true)}
      onDragStop={() => togglePointerEvents(false)}
      onResizeStart={() => togglePointerEvents(true)}
      onResizeStop={() => togglePointerEvents(false)}
      onPointerDown={() => focus(id)}
    >
      <motion.div
        className="border-2 border-outline bg-blue flex flex-col w-full h-full"
        role="dialog"
        aria-labelledby={`titlebar-${id}`}
        aria-modal={false}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ type: "spring", duration: 0.5 }}
      >
        <div className="flex items-center justify-between border-b-2 border-outline px-2 bg-blue p-2">
          <div className="flex items-center gap-2">
            <Image
              className="[image-rendering:pixelated] shrink-0"
              src={appMeta.icon}
              alt=""
              width={24}
              height={24}
              draggable={false}
            />
            <h1 id={`titlebar-${id}`} className="text-xl">
              {appMeta.name}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" onClick={() => close(id)}>
              <X size={16} />
            </Button>
          </div>
        </div>
        <iframe
          src={appMeta.route}
          title={appMeta.name}
          className="w-full min-h-0 grow p-2"
        />
      </motion.div>
    </Rnd>
  );
}
