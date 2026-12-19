import { useRef, useState, type SyntheticEvent } from 'react';
import { advertisementPlaylist } from '../config/advertisements';
import './AdvertisingPlaylist.css';

function findNextAvailableIndex(currentIndex: number, failedIds: ReadonlySet<string>): number | null {
  for (let offset = 1; offset <= advertisementPlaylist.length; offset += 1) {
    const candidateIndex = (currentIndex + offset) % advertisementPlaylist.length;
    if (!failedIds.has(advertisementPlaylist[candidateIndex].id)) {
      return candidateIndex;
    }
  }

  return null;
}

export function AdvertisingPlaylist() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const failedIdsRef = useRef<Set<string>>(new Set());
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedIds, setFailedIds] = useState<ReadonlySet<string>>(new Set());
  const [playbackBlocked, setPlaybackBlocked] = useState(false);
  const activeAdvertisement = advertisementPlaylist[activeIndex];
  const allAdvertisementsFailed = failedIds.size === advertisementPlaylist.length;

  const handleVideoError = () => {
    const failed = new Set(failedIdsRef.current);
    if (failed.has(activeAdvertisement.id)) {
      return;
    }

    failed.add(activeAdvertisement.id);
    failedIdsRef.current = failed;
    setFailedIds(failed);
    setPlaybackBlocked(false);

    const nextIndex = findNextAvailableIndex(activeIndex, failed);
    if (nextIndex !== null) {
      setActiveIndex(nextIndex);
    }
  };

  const handleVideoEnded = () => {
    const nextIndex = findNextAvailableIndex(activeIndex, failedIdsRef.current);
    if (nextIndex === null) {
      return;
    }

    setPlaybackBlocked(false);
    if (nextIndex !== activeIndex) {
      setActiveIndex(nextIndex);
      return;
    }

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      void video.play().then(
        () => setPlaybackBlocked(false),
        () => setPlaybackBlocked(true),
      );
    }
  };

  const handleCanPlay = (event: SyntheticEvent<HTMLVideoElement>) => {
    if (!event.currentTarget.paused) {
      return;
    }

    void event.currentTarget.play().then(
      () => setPlaybackBlocked(false),
      () => setPlaybackBlocked(true),
    );
  };

  const handleRetryPlayback = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    void video.play().then(
      () => setPlaybackBlocked(false),
      () => setPlaybackBlocked(true),
    );
  };

  return (
    <section className="advertising-panel" aria-label="SUCU Radio promotional videos">
      <header className="advertising-heading">
        <span className="advertising-heading-mark" aria-hidden="true" />
        <div>
          <span className="advertising-kicker">YOUR BRAND. OUR VOICE.</span>
          <h2>LET SUCU ELEVATE YOUR BUSINESS</h2>
        </div>
        <span className="advertising-heading-mark" aria-hidden="true" />
      </header>

      <div className="advertising-frame">
        {allAdvertisementsFailed ? (
          <div className="advertising-unavailable" role="status">
            <strong>Promotional feature temporarily unavailable</strong>
            <span>Our next brand story is coming shortly.</span>
          </div>
        ) : (
          <>
            <video
              key={activeAdvertisement.id}
              ref={videoRef}
              className="advertising-video"
              aria-label={`${activeAdvertisement.title} promotional video`}
              autoPlay
              muted
              playsInline
              preload="auto"
              onCanPlay={handleCanPlay}
              onEnded={handleVideoEnded}
              onError={handleVideoError}
            >
              <source src={activeAdvertisement.src} type="video/mp4" />
              Your browser does not support HTML video.
            </video>
            {playbackBlocked && (
              <button className="advertising-retry" type="button" onClick={handleRetryPlayback}>
                Tap to play advert
              </button>
            )}
          </>
        )}
      </div>
    </section>
  );
}
