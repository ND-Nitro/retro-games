import { useState } from "react";

interface GameImageProps {
  src: string;
  alt: string;
}

export function GameImage({ src, alt }: GameImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return <p>Image unavailable</p>;
  }

  return (
    <img src={src} alt={alt} loading="lazy" onError={() => setHasError(true)} />
  );
}
