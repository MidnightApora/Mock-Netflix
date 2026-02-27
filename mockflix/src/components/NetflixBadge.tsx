interface NetflixBadgeProps {
  size?: 'sm' | 'md';
}

export default function NetflixBadge({ size = 'sm' }: NetflixBadgeProps) {
  const textSize = size === 'md' ? 'text-xs' : 'text-[10px]';
  return (
    <span
      className={`text-netflix-red font-black tracking-tight ${textSize}`}
      style={{ fontFamily: 'Arial Black, Arial, sans-serif', letterSpacing: '-0.5px' }}
    >
      N
    </span>
  );
}
