import { mdi, type MdiName } from "@/lib/mdi";

export function Icon({ name, size = 18, className }: { name: MdiName; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={mdi[name]} />
    </svg>
  );
}
