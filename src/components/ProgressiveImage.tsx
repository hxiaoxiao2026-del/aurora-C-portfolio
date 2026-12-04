import { useEffect, useRef, useState } from 'react';

interface ProgressiveImageProps {
  src: string;
  alt: string;
  className?: string;
  darkSurface?: boolean;
  priority?: boolean;
  ariaHidden?: boolean;
  onError?: () => void;
}

export function ProgressiveImage({
  src,
  alt,
  className = '',
  darkSurface = false,
  priority = false,
  ariaHidden = false,
  onError,
}: ProgressiveImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState<boolean>(false);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <>
      {!loaded && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 animate-pulse ${
            darkSurface ? 'bg-zinc-900' : 'bg-zinc-200/70'
          }`}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        aria-hidden={ariaHidden || undefined}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setLoaded(true);
          onError?.();
        }}
        className={`${className} transition-opacity duration-300 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}
