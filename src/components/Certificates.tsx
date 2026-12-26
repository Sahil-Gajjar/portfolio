"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { certificates } from "@/data/site";
import { gsap } from "@/lib/gsap";
import { ease, media } from "@/lib/motion";

type Certificate = (typeof certificates)[number];

/** The thumbnail grows into the dialog and shrinks back when it closes. */
export function Certificates() {
  const dialog = useRef<HTMLDialogElement>(null);
  const thumb = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(certificates[0]);

  useEffect(() => {
    const box = dialog.current!;
    return () => gsap.killTweensOf([box.querySelector("img"), box.querySelector("[data-bar]")]);
  }, []);

  // Where the large image must move to sit exactly on top of the thumbnail.
  const onThumb = (image: Element) => {
    const from = thumb.current!.getBoundingClientRect();
    const to = image.getBoundingClientRect();
    return { x: from.left - to.left, y: from.top - to.top, scaleX: from.width / to.width, scaleY: from.height / to.height, transformOrigin: "0 0" };
  };
  const canMove = () => window.matchMedia(media.motion).matches && thumb.current !== null;

  const open = (item: Certificate, button: HTMLElement) => {
    thumb.current = button;
    flushSync(() => setActive(item));
    const box = dialog.current!;
    box.showModal();
    if (!canMove()) return;
    const image = box.querySelector("img")!;
    gsap.killTweensOf([image, box.querySelector("[data-bar]")]);
    gsap.set(image, { clearProps: "all" });
    gsap.from(image, { ...onThumb(image), duration: 0.5, ease: ease.move, clearProps: "all" });
    gsap.fromTo(box.querySelector("[data-bar]"), { opacity: 0 }, { opacity: 1, duration: 0.25, delay: 0.3 });
  };

  const close = () => {
    const box = dialog.current!;
    if (!canMove()) return box.close();
    const image = box.querySelector("img")!;
    gsap.killTweensOf(image);
    gsap.set(image, { clearProps: "all" });
    gsap.to(box.querySelector("[data-bar]"), { opacity: 0, duration: 0.15, overwrite: true });
    gsap.to(image, { ...onThumb(image), duration: 0.38, ease: ease.move, onComplete: () => {
      box.close();
      gsap.set(image, { clearProps: "all" });
    } });
  };

  const [feature, ...others] = certificates;
  const thumbnail = (item: Certificate, className = "") => (
    <button
      type="button"
      aria-label={`View certificate: ${item.title}`}
      className={`group block w-full cursor-zoom-in overflow-hidden rounded-xl bg-surface ring-1 ring-line transition-shadow duration-300 hover:ring-2 hover:ring-accent ${className}`}
      onClick={(event) => open(item, event.currentTarget)}
    >
      <Image
        src={item.image}
        alt=""
        width={item.width}
        height={item.height}
        className="aspect-[1.41] w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
      />
    </button>
  );

  return (
    <div>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,44rem)_1fr] lg:gap-16 xl:gap-24">
        <div>
          {thumbnail(feature)}
          <h3 className="mt-5 text-3xl font-semibold">{feature.title}</h3>
          <p className="mt-2 text-lg text-muted">{feature.text}</p>
        </div>
        <ul className="grid content-start gap-10 sm:grid-cols-2 lg:grid-cols-1">
          {others.map((item) => (
            <li key={item.title}>
              {thumbnail(item, "lg:max-w-[20rem]")}
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-1 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <dialog
        ref={dialog}
        aria-label={active.title}
        data-lenis-prevent
        className="m-auto max-h-none max-w-[92vw] overflow-visible bg-transparent text-white"
        onClick={(event) => event.target === event.currentTarget && close()}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
      >
        <div data-bar className="mb-2 flex items-center justify-between gap-4">
          <p className="font-medium">{active.title}</p>
          <button type="button" aria-label="Close" className="grid size-11 place-items-center rounded-full transition-colors hover:bg-white/15" onClick={close}>
            <X />
          </button>
        </div>
        <Image
          src={active.image}
          alt={`Certificate: ${active.title}`}
          width={active.width}
          height={active.height}
          className="h-auto max-h-[78svh] w-auto max-w-full rounded-lg"
        />
      </dialog>
    </div>
  );
}
