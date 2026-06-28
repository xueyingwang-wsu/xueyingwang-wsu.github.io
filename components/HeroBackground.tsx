/**
 * Hero backdrop: topographic contour lines (dynamical-systems motif) layered
 * with a sparse network and a faint coordinate grid. Rendered at very low
 * opacity so it reads as texture, not decoration.
 */
export function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-[0.05] dark:opacity-[0.08]"
      >
        {/* Topographic contours */}
        <g fill="none" stroke="#981E32" strokeWidth="0.6">
          <ellipse cx="900" cy="400" rx="500" ry="300" />
          <ellipse cx="900" cy="400" rx="440" ry="255" />
          <ellipse cx="900" cy="400" rx="380" ry="210" />
          <ellipse cx="900" cy="400" rx="320" ry="165" />
          <ellipse cx="900" cy="400" rx="260" ry="120" />
          <ellipse cx="900" cy="400" rx="200" ry="80" />
          <ellipse cx="900" cy="400" rx="140" ry="45" />
        </g>

        {/* Network nodes + edges */}
        <g stroke="#355C7D" fill="#355C7D">
          <circle cx="200" cy="150" r="3" opacity="0.4" />
          <circle cx="350" cy="220" r="2" opacity="0.4" />
          <circle cx="150" cy="300" r="4" opacity="0.3" />
          <circle cx="280" cy="380" r="2" opacity="0.4" />
          <line x1="200" y1="150" x2="350" y2="220" strokeWidth="0.5" opacity="0.25" />
          <line x1="200" y1="150" x2="150" y2="300" strokeWidth="0.5" opacity="0.25" />
          <line x1="350" y1="220" x2="280" y2="380" strokeWidth="0.5" opacity="0.25" />
          <line x1="150" y1="300" x2="280" y2="380" strokeWidth="0.5" opacity="0.25" />
        </g>

        {/* Coordinate grid */}
        <g stroke="#981E32" strokeWidth="0.3" opacity="0.5">
          <line x1="0" y1="100" x2="400" y2="100" />
          <line x1="0" y1="200" x2="400" y2="200" />
          <line x1="0" y1="300" x2="400" y2="300" />
          <line x1="0" y1="400" x2="400" y2="400" />
          <line x1="0" y1="500" x2="400" y2="500" />
          <line x1="100" y1="0" x2="100" y2="800" />
          <line x1="200" y1="0" x2="200" y2="800" />
          <line x1="300" y1="0" x2="300" y2="800" />
        </g>
      </svg>
    </div>
  );
}
