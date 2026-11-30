"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

const dialogId = "contact-dialog";

export function ContactLink({ href, className, children }: Readonly<{
  href: string;
  className?: string;
  children: ReactNode;
}>) {
  return (
    <Link href={href} className={className} aria-haspopup="dialog" onClick={(event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const dialog = document.getElementById(dialogId);
      if (!(dialog instanceof HTMLDialogElement) || typeof dialog.showModal !== "function") return;

      event.preventDefault();
      event.currentTarget.focus({ preventScroll: true });
      if (!dialog.open) dialog.showModal();
    }}>
      {children}
    </Link>
  );
}

export function ContactDialog({ title, close, children }: Readonly<{
  title: string;
  close: string;
  children: ReactNode;
}>) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    function openFromHash() {
      const element = dialog.current;
      if (window.location.hash !== "#contact" || !element || element.open) return;
      if (typeof element.showModal !== "function") return;

      document.querySelector<HTMLElement>("#contact a[aria-haspopup='dialog']")?.focus({ preventScroll: true });
      element.showModal();
    }

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <dialog ref={dialog} id={dialogId} className="contact-dialog contact" aria-labelledby="contact-dialog-title">
      <div className="contact-dialog-head">
        <h2 id="contact-dialog-title">{title}</h2>
        <button type="button" className="contact-close" aria-label={close} onClick={() => dialog.current?.close()}>
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div className="contact-dialog-body">{children}</div>
    </dialog>
  );
}
