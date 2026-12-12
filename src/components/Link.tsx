"use client";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps, FocusEvent, MouseEvent, TouchEvent } from "react";

type Props = ComponentProps<typeof NextLink>;

/**
 * next/link that prefetches on intent (hover, touch, keyboard focus) instead of for every link
 * that scrolls into view. Each prefetch is a Worker request, and a long page has dozens of links,
 * so viewport prefetching multiplied requests per visit by ~4x. A tap still feels instant because
 * touchstart fires ~100 ms before the click.
 */
export default function Link({ prefetch, onMouseEnter, onTouchStart, onFocus, ...props }: Props) {
  const router = useRouter();
  if (prefetch !== undefined) return <NextLink prefetch={prefetch} onMouseEnter={onMouseEnter} onTouchStart={onTouchStart} onFocus={onFocus} {...props} />;
  const warm = () => {
    const h = typeof props.href === "string" ? props.href : props.href.pathname;
    if (h?.startsWith("/")) router.prefetch(h);
  };
  return (
    <NextLink
      {...props}
      prefetch={false}
      onMouseEnter={(e: MouseEvent<HTMLAnchorElement>) => { warm(); onMouseEnter?.(e); }}
      onTouchStart={(e: TouchEvent<HTMLAnchorElement>) => { warm(); onTouchStart?.(e); }}
      onFocus={(e: FocusEvent<HTMLAnchorElement>) => { warm(); onFocus?.(e); }}
    />
  );
}
