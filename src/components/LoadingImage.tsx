import { useState } from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  /** 컨테이너에 적용되는 클래스 (스피너 위치 기준) */
  containerClassName?: string;
}

/**
 * 이미지 로딩 중에 회전 스피너를 표시하고,
 * 로드 완료 시 부드럽게 fade-in 합니다.
 * 스피너는 CSS 애니메이션이라 이미지 다운로드 속도에는 영향이 없습니다.
 */
export default function LoadingImage({
  src,
  alt,
  className,
  containerClassName,
  ...rest
}: LoadingImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative ${containerClassName ?? ''}`}>
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted/30 rounded-xl">
          <Loader2 className="w-6 h-6 text-primary/60 animate-spin" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`${className ?? ''} transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        {...rest}
      />
    </div>
  );
}
