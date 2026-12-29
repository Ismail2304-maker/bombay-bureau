// Tells next/image where to get each photo.
//
// By default Vercel makes the resized copies, and its free plan has a limit.
// Once that limit is reached, every new photo shows as broken (error 402).
// Sanity can resize photos too, so we ask Sanity for the size we need instead.

type LoaderProps = {
  src: string; // the photo's address
  width: number; // the width the visitor's screen needs
  quality?: number;
};

export default function sanityImageLoader({ src, width, quality }: LoaderProps) {
  // Files from our own /public folder (like the logo) are served as they are.
  if (!src.startsWith("https://cdn.sanity.io/")) return src;

  const url = new URL(src);

  // If the address also sets a height, shrink it in step to keep the shape.
  const oldWidth = Number(url.searchParams.get("w"));
  const oldHeight = Number(url.searchParams.get("h"));
  if (oldWidth && oldHeight) {
    url.searchParams.set("h", String(Math.round((oldHeight * width) / oldWidth)));
  }

  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("auto", "format"); // use a smaller format if the browser supports it
  if (!url.searchParams.has("fit")) url.searchParams.set("fit", "max"); // never stretch small photos

  return url.toString();
}
