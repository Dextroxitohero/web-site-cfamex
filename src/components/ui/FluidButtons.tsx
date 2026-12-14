"use client";

import { useEffect } from "react";

/**
 * Da a cada botón .btn-soft el punto por donde entra o sale el cursor, para
 * que la gota de color (ver .btn-soft en globals.css) nazca y se recoja ahí.
 * Un solo listener delegado en el documento cubre todos los botones,
 * incluidos los que aparecen después.
 */
export function FluidButtons() {
  useEffect(() => {
    const place = (event: PointerEvent, entering: boolean) => {
      if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLElement>(".btn-soft");
      if (!button) return;
      // Moverse entre hijos del mismo botón no es entrar ni salir.
      if (event.relatedTarget instanceof Node && button.contains(event.relatedTarget)) return;

      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      button.style.setProperty("--x", `${x}px`);
      button.style.setProperty("--y", `${y}px`);
      if (entering) {
        // Diámetro para cubrir hasta la esquina más lejana, con margen por el borde irregular.
        const reach = Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y));
        button.style.setProperty("--d", `${Math.ceil(reach * 2.3)}px`);
      }
    };

    const onOver = (event: PointerEvent) => place(event, true);
    const onOut = (event: PointerEvent) => place(event, false);
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  return null;
}
