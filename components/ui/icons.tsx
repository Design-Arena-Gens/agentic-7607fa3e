'use client';

import type { SVGProps } from 'react';

const baseProps: SVGProps<SVGSVGElement> = {
  stroke: 'currentColor',
  fill: 'none',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
};

const solidProps: SVGProps<SVGSVGElement> = {
  fill: 'currentColor'
};

export const FolderIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...baseProps} {...props}>
    <path d="M3.5 6.5h6l2 2h9v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 2.5 17V8a1.5 1.5 0 0 1 1.5-1.5Z" />
  </svg>
);

export const DocumentIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...baseProps} {...props}>
    <path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
    <path d="M14 3v6h6" />
    <path d="M8 13h8" />
    <path d="M8 17h5" />
  </svg>
);

export const PhotoIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...baseProps} {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m4 15 4.5-4.5 5 5 2-2 4.5 4.5" />
    <circle cx="9.5" cy="9.5" r="1.5" />
  </svg>
);

export const GlobeIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...baseProps} {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3c2.5 3 2.5 15 0 18" />
    <path d="M9.5 3.5c-1.5 3-1.5 14 0 17" />
    <path d="M14.5 3.5c1.5 3 1.5 14 0 17" />
  </svg>
);

export const SearchIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...baseProps} {...props}>
    <circle cx="11" cy="11" r="6" />
    <path d="M20 20 16.5 16.5" />
  </svg>
);

export const ExternalLinkIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...baseProps} {...props}>
    <path d="M14 4h6v6" />
    <path d="M10 14 20 4" />
    <path d="M20 14v6H4V4h6" />
  </svg>
);

export const PlaySolidIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...solidProps} {...props}>
    <path d="M7 4.5a1.5 1.5 0 0 1 2.3-1.3l8.7 6a1.5 1.5 0 0 1 0 2.6l-8.7 6A1.5 1.5 0 0 1 7 16.5v-12Z" />
  </svg>
);

export const PauseSolidIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...solidProps} {...props}>
    <path d="M6 5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5Zm8 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V5Z" />
  </svg>
);

export const SkipBackIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...solidProps} {...props}>
    <path d="M5.5 4a1.5 1.5 0 0 1 1.5 1.5v13a1.5 1.5 0 0 1-3 0v-13A1.5 1.5 0 0 1 5.5 4Zm14.2 2.2c1-.7 2.3 0 2.3 1.2v9.2c0 1.2-1.3 1.9-2.3 1.2l-7.7-4.6a1.4 1.4 0 0 1 0-2.4l7.7-4.6Z" />
  </svg>
);

export const SkipForwardIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...solidProps} {...props}>
    <path d="M18.5 20a1.5 1.5 0 0 1-1.5-1.5v-13a1.5 1.5 0 0 1 3 0v13a1.5 1.5 0 0 1-1.5 1.5Zm-14.2-2.2c-1 .7-2.3 0-2.3-1.2V7.4c0-1.2 1.3-1.9 2.3-1.2l7.7 4.6a1.4 1.4 0 0 1 0 2.4l-7.7 4.6Z" />
  </svg>
);

export const SliderIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...baseProps} {...props}>
    <path d="M4 12h16" />
    <circle cx="12" cy="12" r="3.5" />
  </svg>
);

export const AdjustmentsIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...baseProps} {...props}>
    <path d="M5 6h14" />
    <path d="M5 12h14" />
    <path d="M5 18h14" />
    <path d="M9 6v8" />
    <path d="M15 12v6" />
  </svg>
);

export const PencilIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...baseProps} {...props}>
    <path d="m4 16 10-10 4 4-10 10H4v-4Z" />
    <path d="m14 6 4 4" />
  </svg>
);

export const CloseIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...baseProps} {...props}>
    <path d="M6 6 18 18" />
    <path d="M6 18 18 6" />
  </svg>
);

export const MinusIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...baseProps} {...props}>
    <path d="M5 12h14" />
  </svg>
);

export const FullScreenIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...baseProps} {...props}>
    <path d="M9 4H5v4" />
    <path d="m15 4h4v4" />
    <path d="m20 15v4h-4" />
    <path d="M4 15v4h4" />
  </svg>
);

export const WifiIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...baseProps} {...props}>
    <path d="M3 9a15 15 0 0 1 18 0" />
    <path d="M6.5 12.5a10 10 0 0 1 11 0" />
    <path d="M10 16a5 5 0 0 1 4 0" />
    <circle cx="12" cy="19" r="1.2" fill="currentColor" />
  </svg>
);

export const SpeakerIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...baseProps} {...props}>
    <path d="m4 9 5-4v14l-5-4H2V9h2Z" />
    <path d="M15 8.5a4.5 4.5 0 0 1 0 6.9" />
    <path d="M18 6a7 7 0 0 1 0 12" />
  </svg>
);

export const BatteryIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" {...baseProps} {...props}>
    <rect x="2" y="7" width="18" height="10" rx="2" />
    <path d="M22 10v4" />
    <rect x="4" y="9" width="10" height="6" rx="1" fill="currentColor" />
  </svg>
);
