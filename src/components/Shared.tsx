import { useEffect, useRef } from "react";
import { site } from "../data/site";
import { directLink } from "../lib/conversation";
import { track } from "../lib/analytics";
export function SocialLinks() {
  return (
    <div className="social-links">
      {[
        ["Instagram", site.instagram, "instagram"],
        ["LinkedIn", site.linkedin, "linkedin"],
        ["WhatsApp", directLink, "whatsapp"],
      ].map(([name, url, icon]) => (
        <a
          key={name}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={name}
          onClick={() => name === "WhatsApp" && track("clique_whatsapp")}
        >
          <img src={"/icons/" + icon + ".svg"} width="24" height="24" alt="" />
        </a>
      ))}
    </div>
  );
}
export function useModal(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    const original = document.body.style.overflow;
    const padding = document.body.style.paddingRight;
    const gutter = window.innerWidth - document.documentElement.clientWidth;
    if (gutter > 0) document.body.style.paddingRight = gutter + "px";
    document.body.style.overflow = "hidden";
    const siblings = [
      ...document.querySelectorAll<HTMLElement>("#root > *"),
    ].filter((x) => x !== ref.current && !x.contains(ref.current));
    siblings.forEach((x) => (x.inert = true));
    const first = ref.current?.querySelector<HTMLElement>(
      'button,a,input,[tabindex="0"]',
    );
    first?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const elements = [
        ...(ref.current?.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),input:not([disabled]),[tabindex="0"]',
        ) || []),
      ].filter((x) => x.getClientRects().length > 0);
      if (!elements.length) return;
      const a = elements[0],
        b = elements[elements.length - 1];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        b.focus();
      } else if (!e.shiftKey && document.activeElement === b) {
        e.preventDefault();
        a.focus();
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = original;
      document.body.style.paddingRight = padding;
      siblings.forEach((x) => (x.inert = false));
      document.removeEventListener("keydown", key);
      before?.focus({ preventScroll: true });
    };
  }, [open]);
  return ref;
}
export function WhatsAppButton({ hidden }: { hidden: boolean }) {
  return hidden ? null : (
    <a
      className="whatsapp-fixed"
      href={directLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar direto no WhatsApp com o Leandro"
      onClick={() => track("clique_whatsapp")}
    >
      <img src="/icons/whatsapp.svg" alt="" width="28" height="28" />
    </a>
  );
}
export function LineIcon({ type }: { type: string }) {
  return (
    <svg
      className="line-icon"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      {type === "site" ? (
        <>
          <rect x="5" y="8" width="38" height="29" rx="3" />
          <path d="M5 16h38M17 43h14M24 37v6M10 12h1m4 0h1m4 0h1" />
          <path d="m18 23-5 4 5 4m12-8 5 4-5 4m-4-10-4 12" />
        </>
      ) : type === "search" ? (
        <>
          <circle cx="21" cy="21" r="14" />
          <path d="m31 31 12 12M13 22h16M21 13v16" />
          <path d="m33 5 2 4 4 2-4 2-2 4-2-4-4-2 4-2z" />
        </>
      ) : (
        <>
          <path d="M39 28a15 15 0 0 0 3-9C42 10 34 4 24 4S6 10 6 19c0 4 2 8 5 11L8 40l11-5h5" />
          <path d="M16 18h16m-16 7h9m4 12 5 5 10-13" />
        </>
      )}
    </svg>
  );
}
