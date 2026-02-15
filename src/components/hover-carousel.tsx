import { useEffect, useRef, useState } from "react";

type Props = {
  images: string[];
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
};

export default function HoverCarousel({
  images,
  alt = "",
  width = 25,
  height = 25,
  className = "",
}: Props) {
  const [index, setIndex] = useState(0);
  const intervalRef = useRef<number | null>(null);

  const start = () => {
    if (images.length <= 1 || intervalRef.current !== null) return;
    intervalRef.current = window.setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 1200);
  };

  const stop = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIndex(0);
  };

  useEffect(() => {
    return () => {
      stop();
    };
  }, []);

  return (
    <div onMouseEnter={start} onMouseLeave={stop} className={"inline-block"}>
      <img
        key={index}
        className={`${className}`}
        src={images[index]}
        alt={alt}
        width={width}
        height={height}
      />
    </div>
  );
}
