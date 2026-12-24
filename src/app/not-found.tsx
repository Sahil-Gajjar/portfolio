import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <h1 className="heading">This page does not exist</h1>
      <p className="mb-8 mt-4 text-lg text-muted">The link may be old or mistyped.</p>
      <ButtonLink href="/">Go to the home page</ButtonLink>
    </div>
  );
}
