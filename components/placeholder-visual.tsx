export function PlaceholderVisual({ variant = 'molecule', label = 'IMAGE PLACEHOLDER', className = '' }: { variant?: 'molecule' | 'lab' | 'people' | 'event' | 'abstract'; label?: string; className?: string }) {
  return <div className={`placeholder-visual visual-${variant} ${className}`} aria-label={label} role="img"><div className="visual-grid"/><div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/><div className="visual-core"/><span className="visual-label">{label}</span><span className="visual-index">CHEA / NITC</span></div>;
}
