import React, { useState } from 'react';

function getWebpSrcSet(src) {
  if (typeof src !== 'string' || !src.startsWith('/')) return null;
  if (!/\.(png|jpe?g)$/i.test(src)) return null;
  const webpPath = src.replace(/\.(png|jpe?g)$/i, '.webp');
  // Encode spaces and commas so HTML srcset never splits a single candidate URL.
  return encodeURI(webpPath).replace(/,/g, '%2C');
}

export default function PictureImage({
  src,
  alt = '',
  pictureClassName = 'contents',
  onError,
  ...props
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const webpSrcSet = failedSrc === src ? null : getWebpSrcSet(src);

  const handleError = (e) => {
    if (webpSrcSet) {
      setFailedSrc(src);
      return;
    }
    onError?.(e);
  };

  if (!webpSrcSet) {
    return <img src={src} alt={alt} onError={onError} {...props} />;
  }

  return (
    <picture className={pictureClassName}>
      <source srcSet={webpSrcSet} type="image/webp" />
      <img src={src} alt={alt} onError={handleError} {...props} />
    </picture>
  );
}
