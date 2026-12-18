// Shows an image or a looping silent video, depending on the file type.
// Used wherever the site previously showed animated GIFs, which are now MP4s.

import { useEffect, useRef, type CSSProperties } from 'react';

/** True for files that should be rendered with <video> instead of <img>. */
export function isVideo(src: string | undefined): boolean {
  return !!src && /\.(mp4|webm|mov)(?:[?#]|$)/i.test(src);
}

interface MediaProps {
  src: string;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  /** Videos only: play when true, pause (on the current frame) when false. Default true. */
  playing?: boolean;
}

/**
 * Drop-in replacement for <img> that also accepts videos.
 * Videos behave like GIFs: muted, looping, inline (no fullscreen on iPhone), no controls.
 */
function Media({ src, alt = '', className, style, playing = true }: MediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      // play() rejects if the browser blocks autoplay; the first frame still shows, so ignore it.
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [playing, src]);

  if (!isVideo(src)) {
    return <img src={src} alt={alt} className={className} style={style} draggable={false} />;
  }

  return (
    <video
      ref={videoRef}
      src={src}
      className={className}
      style={style}
      muted
      loop
      playsInline
      autoPlay={playing}
      // Only fetch the whole file for videos that are actually playing.
      preload={playing ? 'auto' : 'metadata'}
      disablePictureInPicture
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      draggable={false}
    />
  );
}

export default Media;
