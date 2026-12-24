"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { certificates } from "@/data/site";
import { Reveal } from "./Reveal";

export function Certificates() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(certificates[0]);

  return (
    <>
      <ul className="grid gap-8 md:grid-cols-3">
        {certificates.map((item, i) => (
          <li key={item.title}>
            <Reveal delay={i * 0.1}>
              <button
                type="button"
                aria-label={`View certificate: ${item.title}`}
                className="group block w-full cursor-zoom-in overflow-hidden rounded-xl border border-line bg-surface"
                onClick={() => {
                  setActive(item);
                  dialog.current?.showModal();
                }}
              >
                <Image
                  src={item.image}
                  alt=""
                  width={item.width}
                  height={item.height}
                  className="aspect-[1.41] w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.04]"
                />
              </button>
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-1 text-muted">{item.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label={active.title}
        data-lenis-prevent
        className="m-auto w-[min(92vw,60rem)] rounded-xl bg-surface p-3 text-text"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <div className="mb-2 flex items-center justify-between gap-4 pl-2">
          <p className="font-medium">{active.title}</p>
          <button type="button" aria-label="Close" className="grid size-11 place-items-center" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <Image src={active.image} alt={`Certificate: ${active.title}`} width={active.width} height={active.height} className="max-h-[78vh] w-full rounded-lg object-contain" />
      </dialog>
    </>
  );
}
