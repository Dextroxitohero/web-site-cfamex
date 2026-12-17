"use client";

import { MarkerUnderline } from "@/components/ui/MarkerUnderline";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { NAV_LINKS, SUBSCRIBE_URL } from "./site";
import styles from "./Navbar.module.css";

export function Navbar() {
  const pathname = usePathname();
  const menuId = useId();
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Al bajar, la barra flotante se acopla al borde superior.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 16);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onOutside = (event: Event) => {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) close();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    };
    const desktop = window.matchMedia("(width > 68rem), (min-width: 64rem) and (orientation: landscape)");
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    document.addEventListener("keydown", onKey);
    window.addEventListener("popstate", close);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <header className={styles.header} data-scrolled={scrolled}>
      <nav ref={nav} className={styles.nav} aria-label="Principal" data-photo={pathname === "/cursos"}>
        <Link href="/" className={styles.brand} aria-label="CFA MEX, inicio" onClick={() => setOpen(false)}>
          <Image
            src="/brand/logo-cfa.png"
            alt="CFA MEX"
            width={1169}
            height={354}
            unoptimized
          />
        </Link>
        <button
          ref={toggle}
          type="button"
          className={styles.toggle}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        />
        <ul id={menuId} className={styles.menu} data-open={open}>
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
                <MarkerUnderline className={styles.marker} />
              </Link>
            </li>
          ))}
          <li className={styles.subscribeItem}>
            <a
              className={`${styles.subscribe} btn-soft`}
              href={SUBSCRIBE_URL}
              aria-label="Suscríbete por correo electrónico"
              onClick={() => setOpen(false)}
            >
              Suscríbete
              <FiArrowUpRight aria-hidden="true" size={19} />
            </a>
          </li>
        </ul>
        <a
          className={`${styles.subscribe} btn-soft`}
          href={SUBSCRIBE_URL}
          aria-label="Suscríbete por correo electrónico"
          onClick={() => setOpen(false)}
        >
          Suscríbete
          <FiArrowUpRight aria-hidden="true" size={19} />
        </a>
      </nav>
    </header>
  );
}
