import React, { useState } from 'react';

interface ProductThumbnailProps {
  imageUrl: string;
  alt: string;
  className?: string;
}

export const ProductThumbnail: React.FC<ProductThumbnailProps> = ({
  imageUrl,
  alt,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-lg bg-[#EFEEEA] ${className}`}
    >
      {!failed ? (
        <img
          src={imageUrl}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-1.5 mix-blend-multiply transition-transform duration-200"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EAE8E2] to-[#DDDAD2] p-2 text-center">
          <span className="text-[10px] font-medium tracking-tight text-[#6E6E69] line-clamp-2">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
};
