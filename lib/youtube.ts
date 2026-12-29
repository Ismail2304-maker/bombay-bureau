// Finds the video ID inside a YouTube link, e.g.
// https://youtube.com/shorts/abcdefghijk?si=xyz  ->  abcdefghijk
// Returns null if the link isn't a YouTube video.
export function getYouTubeId(link?: string | null): string | null {
  if (!link) return null;

  let url: URL;
  try {
    url = new URL(link);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^(www|m)\./, "");
  let id: string | null | undefined = null;

  if (host === "youtu.be") {
    id = url.pathname.split("/")[1];
  } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    const [, kind, value] = url.pathname.split("/");
    id = ["shorts", "embed", "live"].includes(kind) ? value : url.searchParams.get("v");
  }

  // Every YouTube video ID is exactly 11 characters.
  return id && /^[\w-]{11}$/.test(id) ? id : null;
}
