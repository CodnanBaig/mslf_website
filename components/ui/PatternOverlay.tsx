interface PatternOverlayProps {
  pattern?: "paisley" | "geometric" | "floral";
  opacity?: number;
  className?: string;
}

export default function PatternOverlay({ 
  pattern = "paisley", 
  opacity = 0.05,
  className = "" 
}: PatternOverlayProps) {
  const patterns = {
    paisley: (
      <pattern id="paisley" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
        <path
          d="M20,50 Q30,20 50,30 Q70,40 60,60 Q50,80 30,70 Q10,60 20,50 Z"
          fill="currentColor"
          opacity={opacity}
        />
        <circle cx="40" cy="50" r="5" fill="currentColor" opacity={opacity * 0.5} />
      </pattern>
    ),
    geometric: (
      <pattern id="geometric" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
        <path
          d="M0,0 L30,15 L60,0 L45,30 L60,60 L30,45 L0,60 L15,30 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity={opacity}
        />
      </pattern>
    ),
    floral: (
      <pattern id="floral" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
        <circle cx="40" cy="40" r="8" fill="currentColor" opacity={opacity} />
        <circle cx="40" cy="20" r="6" fill="currentColor" opacity={opacity * 0.7} />
        <circle cx="60" cy="40" r="6" fill="currentColor" opacity={opacity * 0.7} />
        <circle cx="40" cy="60" r="6" fill="currentColor" opacity={opacity * 0.7} />
        <circle cx="20" cy="40" r="6" fill="currentColor" opacity={opacity * 0.7} />
      </pattern>
    ),
  };

  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      <svg className="w-full h-full text-burgundy">
        <defs>{patterns[pattern]}</defs>
        <rect width="100%" height="100%" fill={`url(#${pattern})`} />
      </svg>
    </div>
  );
}

