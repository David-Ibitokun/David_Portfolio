import { useEffect, useRef, useState } from 'react';

/**
 * Image that reveals itself once decoded, with a themed skeleton held over it
 * until then. The skeleton sits on top of the image rather than replacing it,
 * so the image keeps whatever opacity/hover classes the caller supplies.
 */
export default function SmartImage({
  src,
  alt = '',
  wrapperClassName = '',
  className = '',
  eager = false,
  ...imgProps
}) {
  const imgRef = useRef(null);
  const [state, setState] = useState({ src, loaded: false });

  if (state.src !== src) {
    setState({ src, loaded: false });
  }

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete) {
      setState((current) =>
        current.src === src ? { ...current, loaded: true } : current
      );
    }
  }, [src]);

  const handleSettled = () => {
    setState((current) => ({ ...current, loaded: true }));
  };

  return (
    <span className={`relative block overflow-hidden ${wrapperClassName}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={handleSettled}
        onError={handleSettled}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={className}
        {...imgProps}
      />
      {!state.loaded && (
        <span aria-hidden="true" className="skeleton absolute inset-0 rounded-none" />
      )}
    </span>
  );
}
