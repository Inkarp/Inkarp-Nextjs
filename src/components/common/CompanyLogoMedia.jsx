import Image from "next/image";

function isVideoLogo(src) {
  return /\.(mp4|webm|ogg)$/i.test(src);
}

function isAnimatedImage(src) {
  return /\.gif(?:$|\?)/i.test(src);
}

export default function CompanyLogoMedia({
  alt,
  className = "object-contain",
  priority = false,
  sizes,
  src,
}) {
  if (isVideoLogo(src)) {
    return (
      <video
        aria-label={alt}
        autoPlay
        className={`absolute inset-0 h-full w-full ${className}`}
        loop
        muted
        playsInline
        preload="auto"
        src={src}
      />
    );
  }

  // Always eager: the header, footer and search copies share one file, and
  // Next matches its LCP image by file, so a lazy footer copy set off the
  // "add loading=eager" warning for the header logo. One small SVG, fetched once.
  return (
    <Image
      alt={alt}
      className={className}
      fill
      loading="eager"
      priority={priority}
      sizes={sizes}
      src={src}
      unoptimized={isAnimatedImage(src)}
    />
  );
}
