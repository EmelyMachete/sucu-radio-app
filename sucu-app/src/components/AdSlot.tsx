interface AdSlotProps {
  artwork?: string;
  artworkAlt?: string;
  videoSrc?: string;
  videoPoster?: string;
  videoTitle?: string;
}

export function AdSlot({ artwork, artworkAlt = 'Advertisement artwork', videoSrc, videoPoster, videoTitle = 'SUCU advertisement video' }: AdSlotProps) {
  const hasMedia = Boolean(artwork || videoSrc);

  return (
    <aside className={`ad-slot${hasMedia ? ' ad-slot--artwork' : ''}`} aria-label="Advertisement">
      {artwork ? (
        <img className="ad-slot-image" src={artwork} alt={artworkAlt} />
      ) : videoSrc ? (
        <video
          className="ad-slot-video"
          src={videoSrc}
          poster={videoPoster}
          aria-label={videoTitle}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      ) : (
        <>
          <span className="ad-slot-label">Advertisement</span>
          <strong>YOUR BRAND HERE</strong>
          <span>Contact SUCU Radio SA to feature your business</span>
        </>
      )}
    </aside>
  );
}
