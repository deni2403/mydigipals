import type { ComponentPropsWithoutRef } from "react";
import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import { Callout } from "@/components/mdx/Callout";

/**
 * Komponen global untuk semua file MDX (wajib ada untuk @next/mdx + App Router).
 * - Markdown `![alt](/images/...)` dirender dengan next/image.
 * - <Callout> tersedia di semua MDX tanpa import.
 */
const components = {
  img: ({ src, alt }: ComponentPropsWithoutRef<"img">) =>
    typeof src === "string" ? (
      <Image
        src={src}
        alt={alt ?? ""}
        width={1600}
        height={900}
        sizes="(min-width: 768px) 768px, 100vw"
        className="h-auto w-full rounded-xl"
      />
    ) : null,
  Callout,
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
