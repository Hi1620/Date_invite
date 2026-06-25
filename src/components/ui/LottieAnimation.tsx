'use client';

import Lottie from 'lottie-react';
import type { CSSProperties } from 'react';

interface LottieAnimationProps {
  animationData: unknown;
  loop?: boolean;
  className?: string;
  style?: CSSProperties;
}

export default function LottieAnimation({ animationData, loop = true, className = '', style }: LottieAnimationProps) {
  return (
    <div className={`pointer-events-none ${className}`} style={style}>
      <Lottie autoplay loop={loop} animationData={animationData} />
    </div>
  );
}
