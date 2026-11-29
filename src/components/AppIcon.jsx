const iconSizes = {
  small: 18,
  medium: 22,
  large: 28,
};

export default function AppIcon({ icon: Icon, size = 'medium', className = '' }) {
  return (
    <Icon
      className={`app-icon ${className}`.trim()}
      size={iconSizes[size] ?? iconSizes.medium}
      strokeWidth={2}
      aria-hidden="true"
      focusable="false"
    />
  );
}
