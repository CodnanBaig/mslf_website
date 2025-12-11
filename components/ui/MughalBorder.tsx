interface MughalBorderProps {
  className?: string;
  corner?: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "all";
}

export default function MughalBorder({ className = "", corner = "all" }: MughalBorderProps) {
  const corners = {
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0 rotate-90",
    "bottom-left": "bottom-0 left-0 -rotate-90",
    "bottom-right": "bottom-0 right-0 rotate-180",
  };

  const cornerPath = "M0,0 L80,0 L80,8 Q40,20 0,8 Z M0,0 L0,80 L8,80 Q20,40 8,0 Z";

  if (corner === "all") {
    return (
      <>
        {Object.entries(corners).map(([key, position]) => (
          <div key={key} className={`absolute ${position} w-20 h-20 pointer-events-none ${className}`}>
            <svg viewBox="0 0 80 80" className="w-full h-full">
              <path d={cornerPath} fill="currentColor" className="text-gold opacity-80" />
              <path
                d="M8,8 Q20,15 8,22 Q15,20 22,8 Q15,15 8,8"
                fill="currentColor"
                className="text-antique-gold"
              />
            </svg>
          </div>
        ))}
      </>
    );
  }

  return (
    <div className={`absolute ${corners[corner]} w-20 h-20 pointer-events-none ${className}`}>
      <svg viewBox="0 0 80 80" className="w-full h-full">
        <path d={cornerPath} fill="currentColor" className="text-gold opacity-80" />
        <path
          d="M8,8 Q20,15 8,22 Q15,20 22,8 Q15,15 8,8"
          fill="currentColor"
          className="text-antique-gold"
        />
      </svg>
    </div>
  );
}

