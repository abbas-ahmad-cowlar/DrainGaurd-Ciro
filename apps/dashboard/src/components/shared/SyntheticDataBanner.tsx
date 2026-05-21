export interface SyntheticDataBannerProps {
  readonly label: string;
}

export function SyntheticDataBanner({ label }: SyntheticDataBannerProps) {
  return (
    <div className="dg-banner dg-banner-synthetic" role="status" aria-label={label}>
      <span>{label}</span>
    </div>
  );
}
