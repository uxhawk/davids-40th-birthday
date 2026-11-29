// Embedded YouTube player. Uses the privacy-friendly "nocookie" host, which
// sets no tracking cookies until the visitor presses play.
export function VideoEmbed({ youtubeId, title }: { youtubeId: string; title: string }) {
  return (
    <iframe
      title={title}
      src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      className="block aspect-video w-full rounded-xl border-2 border-haze bg-night"
    />
  );
}
