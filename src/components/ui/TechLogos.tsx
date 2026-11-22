import React from 'react';

interface TechLogoProps extends React.ComponentPropsWithoutRef<'svg'> {
  name: string;
  monochrome?: boolean;
}

export function TechLogo({
  name,
  monochrome = false,
  className = 'h-5 w-5',
  ...props
}: TechLogoProps) {
  const normalized = name.toLowerCase().trim();

  // Next.js
  if (normalized.includes('next')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
        <circle
          cx="12"
          cy="12"
          r="10.2"
          fill={monochrome ? 'none' : '#000000'}
          stroke={monochrome ? 'currentColor' : '#333333'}
          strokeWidth={monochrome ? '2' : '1'}
        />
        <path
          d="M16.2 17.5L8.2 7.5H6.5V16.5H8V9.3L15.2 18.2C15.5 18 15.9 17.7 16.2 17.5Z"
          fill={monochrome ? 'currentColor' : '#ffffff'}
        />
        <rect x="15" y="7.5" width="1.5" height="9" fill={monochrome ? 'currentColor' : '#ffffff'} />
      </svg>
    );
  }

  // React
  if (normalized.includes('react')) {
    const stroke = monochrome ? 'currentColor' : '#61DAFB';
    return (
      <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} fill="none" {...props}>
        <circle cx="0" cy="0" r="2.05" fill={stroke} />
        <g stroke={stroke} strokeWidth="1.2" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    );
  }

  // Flutter
  if (normalized.includes('flutter')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
        <path
          d="M14.2 2.5L3 13.7l3.5 3.5L21.2 2.5h-7zM14.2 11.5L8.7 17l5.5 5.5h7l-5.5-5.5 5.5-5.5h-7z"
          fill={monochrome ? 'currentColor' : '#02569B'}
        />
        <path
          d="M14.2 11.5l-3 3 2.5 2.5 3-3-2.5-2.5z"
          fill={monochrome ? 'currentColor' : '#0175C2'}
          fillOpacity={monochrome ? '0.75' : '1'}
        />
        <path
          d="M13.7 17l3.5 3.5 4-4-3.5-3.5-4 4z"
          fill={monochrome ? 'currentColor' : '#29B6F6'}
          fillOpacity={monochrome ? '0.9' : '1'}
        />
      </svg>
    );
  }

  // Supabase
  if (normalized.includes('supabase')) {
    const fill = monochrome ? 'currentColor' : '#3ECF8E';
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
        <path
          d="M13.3 22.8c-.8.9-2.3.4-2.4-.8l-.8-9.1h8.7c1.3 0 1.9 1.5 1 2.4l-6.5 7.5z"
          fill={fill}
        />
        <path
          d="M10.7 1.2c.8-.9 2.3-.4 2.4.8l.8 9.1H5.2c-1.3 0-1.9-1.5-1-2.4l6.5-7.5z"
          fill={fill}
          fillOpacity="0.65"
        />
      </svg>
    );
  }

  // Tailwind CSS
  if (normalized.includes('tailwind')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
        <path
          d="M12 6c-3.6 0-5.4 1.8-5.4 5.4 1.2-1.8 2.7-2.4 4.5-1.8 1.2.4 2.1 1.3 3.1 2.3 1.7 1.7 3.7 3.7 8.6 3.7 3.6 0 5.4-1.8 5.4-5.4-1.2 1.8-2.7 2.4-4.5 1.8-1.2-.4-2.1-1.3-3.1-2.3C18.9 8 16.9 6 12 6zM2.8 14.8c-3.6 0-5.4 1.8-5.4 5.4 1.2-1.8 2.7-2.4 4.5-1.8 1.2.4 2.1 1.3 3.1 2.3 1.7 1.7 3.7 3.7 8.6 3.7 3.6 0 5.4-1.8 5.4-5.4-1.2 1.8-2.7 2.4-4.5 1.8-1.2-.4-2.1-1.3-3.1-2.3-1.7-1.7-3.7-3.7-8.6-3.7z"
          fill={monochrome ? 'currentColor' : '#38BDF8'}
          transform="scale(0.85) translate(2, 0)"
        />
      </svg>
    );
  }

  // TypeScript
  if (normalized.includes('typescript') || normalized === 'ts') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
        <rect
          width="22"
          height="22"
          x="1"
          y="1"
          rx="4"
          fill={monochrome ? 'none' : '#3178C6'}
          stroke={monochrome ? 'currentColor' : 'none'}
          strokeWidth={monochrome ? '2' : '0'}
        />
        <path
          d="M11.5 14.5c-.3.8-.8 1.4-1.5 1.8-.7.4-1.6.6-2.6.6-1.5 0-2.6-.5-3.4-1.4-.8-.9-1.2-2.2-1.2-3.8 0-1.7.4-3 1.3-3.9.9-.9 2-1.4 3.5-1.4 1 0 1.9.2 2.6.7.7.5 1.2 1.1 1.4 2h-1.8c-.2-.5-.5-.9-.9-1.2-.4-.3-1-.4-1.7-.4-1 0-1.8.3-2.3 1-.5.7-.8 1.8-.8 3.2 0 1.5.3 2.5.8 3.2.5.7 1.3 1 2.3 1 .6 0 1.2-.2 1.6-.5.4-.3.7-.8.9-1.5h1.7zm10.7-3.2c0 1.2-.4 2.2-1.1 2.9-.7.7-1.8 1-3.2 1h-3.6v-7.8h3.6c1.3 0 2.4.3 3.1 1 .8.7 1.2 1.7 1.2 2.9zm-1.8 0c0-.8-.2-1.4-.7-1.8-.5-.4-1.2-.6-2.2-.6h-1.6v4.8h1.6c1 0 1.7-.2 2.2-.6.5-.4.7-1 .7-1.8z"
          fill={monochrome ? 'currentColor' : '#ffffff'}
        />
      </svg>
    );
  }

  // Firebase
  if (normalized.includes('firebase')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
        <path
          d="M4.6 15.8L7.3 2.8c.1-.5.8-.7 1.1-.3l3.2 6.1-7 7.2z"
          fill={monochrome ? 'currentColor' : '#FFA000'}
          fillOpacity={monochrome ? '0.7' : '1'}
        />
        <path
          d="M13.7 3.4c.4-.5 1.2-.3 1.3.3l1.8 10.3-3.1-10.6z"
          fill={monochrome ? 'currentColor' : '#F57C00'}
          fillOpacity={monochrome ? '0.85' : '1'}
        />
        <path
          d="M16.5 13.7l-4.1-10.9c-.2-.5-.9-.6-1.2-.1l-7.8 14.8 13.1-3.8z"
          fill={monochrome ? 'currentColor' : '#FFCA28'}
        />
        <path
          d="M3.4 18l.8-2.6 7.4 7.2c.4.4.9.4 1.3 0l7.7-7.2.3 1.9c.2 1.5-.9 2.9-2.4 2.9H5.5c-1.2 0-2.1-.9-2.1-2.2z"
          fill={monochrome ? 'currentColor' : '#FFA000'}
        />
      </svg>
    );
  }

  // PostgreSQL
  if (normalized.includes('postgres')) {
    const stroke = monochrome ? 'currentColor' : '#4E8EC2';
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
        <path
          d="M12 3C7 3 3 6.5 3 11c0 2.5 1.5 5 4 6.5V21l4-2c.3 0 .7.1 1 .1 5 0 9-3.5 9-8s-4-9-9-9z"
          stroke={stroke}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M8 12c.5 1.5 2 2 4 2s3.5-.5 4-2" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    );
  }

  // NestJS
  if (normalized.includes('nest')) {
    const fill = monochrome ? 'currentColor' : '#E0234E';
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
        <path
          d="M19.8 11.4c-.3-2.9-1.7-5.6-4-7.3-.4-.3-.9.1-.8.5.3 1.4.1 2.7-.6 3.7-.9-2.4-2.8-4.2-5.4-5.1-.5-.2-.9.3-.7.8.7 1.7.7 3.5-.2 5-1.1-.8-2.2-1.1-3.3-.9-.4.1-.6.6-.3.9 1.1 1.2 1.5 2.7 1.1 4.4-.5 2.4.3 4.8 2.2 6.4 1.6 1.3 3.7 1.9 5.8 1.6 3.9-.5 6.6-4.4 6.2-10zm-4.1 5.1c-1.1 1.1-2.8 1.5-4.3 1.1-1.3-.4-2.2-1.4-2.4-2.7-.2-1.1.3-2.3 1.3-2.9.3-.2.7 0 .7.4 0 .8.4 1.5 1.2 1.8.9.3 1.9-.1 2.4-.9.4-.6.4-1.4.1-2.1-.2-.4.3-.8.6-.5 1.4 1.1 1.8 4.2.4 5.8z"
          fill={fill}
        />
      </svg>
    );
  }

  // Vite
  if (normalized.includes('vite')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
        <path
          d="M21.5 4.2L12.6 20.1c-.3.5-1 .5-1.2 0L2.5 4.2c-.3-.5.1-1.1.7-1l8.8 1.6c.1 0 .2 0 .4 0l8.4-1.6c.6-.1 1 .5.7 1z"
          fill={monochrome ? 'none' : '#646CFF'}
          stroke={monochrome ? 'currentColor' : '#9499FF'}
          strokeWidth={monochrome ? '1.8' : '0.8'}
          strokeLinejoin="round"
        />
        <path
          d="M15.8 2.5L9.8 3.7c-.2 0-.4.2-.4.5l-.4 6.2c0 .3.3.5.5.4l1.7-.4c.3-.1.6.2.5.5l-.5 2.5c-.1.3.2.6.5.5l1-.3c.3-.1.6.2.5.5l-.8 3.8c-.1.4.4.6.7.2l4.8-7.4c.2-.3-.1-.7-.4-.6l-1.9.4c-.3.1-.6-.2-.5-.5l1.3-6.2c.1-.3-.2-.6-.6-.5z"
          fill={monochrome ? 'currentColor' : '#FFCA28'}
        />
      </svg>
    );
  }

  // Prisma
  if (normalized.includes('prisma')) {
    const color = monochrome ? 'currentColor' : '#2DD4BF';
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
        <path
          d="M10.9 2.6L4.2 14.3c-.3.6-.3 1.3.1 1.8l2.9 4.5c.4.6 1.1.9 1.8.7l10.2-3.1c.9-.3 1.4-1.2 1-2.1L13.4 2.6c-.5-1-2-1-2.5 0z"
          stroke={color}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M11.6 4.8L8.4 19.6"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // GSAP
  if (normalized.includes('gsap')) {
    const fill = monochrome ? 'currentColor' : '#0AE448';
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
        <path
          d="M12.2 2.5C7 2.5 3 6.6 3 12s4 9.5 9.2 9.5c4.8 0 8.5-3.3 8.8-8.3v-1.9h-8.8v3.1h5.1c-.5 2.3-2.4 3.7-5 3.7-3.2 0-5.6-2.5-5.6-6.1s2.4-6.1 5.6-6.1c1.9 0 3.5.8 4.5 2.1l2.6-2.4C17.8 3.6 15.3 2.5 12.2 2.5z"
          fill={fill}
        />
      </svg>
    );
  }

  // Three.js
  if (normalized.includes('three')) {
    const stroke = monochrome ? 'currentColor' : '#FFFFFF';
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
        <path
          d="M3.5 4.2L20.8 9.2L8.2 21L3.5 4.2Z"
          stroke={stroke}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M12.1 6.7L14.5 15.1L5.8 12.6L12.1 6.7Z"
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M9 9.7L13.3 10.9L10.2 13.8L9 9.7Z"
          stroke={stroke}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Astro
  if (normalized.includes('astro')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
        <path
          d="M8.5 19a6.5 6.5 0 0 1 7 0M12 2.5v3.5m0 0a6 6 0 0 1 6 6c0 3-2 5.5-6 6.5-4-1-6-3.5-6-6.5a6 6 0 0 1 6-6z"
          stroke={monochrome ? 'currentColor' : '#FF5D01'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Vercel
  if (normalized.includes('vercel')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" {...props}>
        <path d="M12 2L24 22H0L12 2Z" />
      </svg>
    );
  }

  // Shadcn UI
  if (normalized.includes('shadcn')) {
    return (
      <svg viewBox="0 0 256 256" className={className} fill="none" {...props}>
        <line
          x1="208"
          y1="128"
          x2="128"
          y2="208"
          stroke="currentColor"
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="192"
          y1="40"
          x2="40"
          y2="192"
          stroke="currentColor"
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Node.js
  if (normalized.includes('node')) {
    const color = monochrome ? 'currentColor' : '#68A063';
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
        <path d="M12 2l9 5.2v10.4L12 22.8 3 17.6V7.2L12 2z" stroke={color} strokeWidth="1.9" strokeLinejoin="round" />
        <circle cx="12" cy="12.4" r="3" fill={color} />
      </svg>
    );
  }

  // Python
  if (normalized.includes('python')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" {...props}>
        <path
          d="M11.9 2c-3.1 0-5.1.7-5.1 2.8v2.1h5.2V8H4.6C2.6 8 1 9.4 1 12.3c0 2.7 1.4 4.3 3.6 4.3h1.8v-2.3c0-2.3 2-4.1 4.5-4.1h5.1V7c0-2.8-2.6-5-4.1-5zm-1.8 1.6a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"
          fill={monochrome ? 'currentColor' : '#3776AB'}
        />
        <path
          d="M12.1 22c3.1 0 5.1-.7 5.1-2.8v-2.1h-5.2V16h7.4c2 0 3.6-1.4 3.6-4.3 0-2.7-1.4-4.3-3.6-4.3h-1.8v2.3c0-2.3-2 4.1-4.5 4.1H8V17c0 2.8 2.6 5 4.1 5zm1.8-1.6a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"
          fill={monochrome ? 'currentColor' : '#FFD43B'}
          fillOpacity={monochrome ? '0.75' : '1'}
        />
      </svg>
    );
  }

  // Generic fallback geometric mark (matches HTML brand mark style)
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" {...props}>
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="2.2" />
      <path d="M10 2.5C14.1421 2.5 17.5 5.85786 17.5 10C17.5 14.1421 14.1421 17.5 10 17.5V2.5Z" fill="currentColor" />
    </svg>
  );
}
