import { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface AnimeImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
}

export function AnimeImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackTitle = 'مشهد مسحور',
}: AnimeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#2d142c] via-[#4c1c34] to-[#1e1227] text-[#f5e3c8] ${className}`}
      >
        <Flower2 className="h-10 w-10 text-[#dfbe7f]/70 mb-3" strokeWidth={1.3} />
        <p className="font-arabic text-xl text-[#f5e3c8]/90">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#1b1020] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
