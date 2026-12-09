/** Compact number formatting for repo stats: 999, 1.2k, 10k, 1.5M */
export function formatCount(value?: number | null): string {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";

  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1).replace(/\.0$/, "")}k`;
  return String(value);
}

/** Human readable relative time in Indonesian, e.g. "2 hari lalu", "5 bulan lalu" */
export function timeAgo(iso?: string | null): string {
  if (!iso) return "—";

  const timestamp = new Date(iso).getTime();
  if (Number.isNaN(timestamp)) return "—";

  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  if (seconds < 60) return "baru saja";

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} menit lalu`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;

  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} hari lalu`;

  const months = Math.floor(days / 30);
  if (months < 12) return `${months} bulan lalu`;

  const years = Math.floor(days / 365);
  return `${years} tahun lalu`;
}

/** Repo size from GitHub (in KB) to a readable label */
export function formatRepoSize(sizeKb?: number | null): string {
  if (sizeKb === null || sizeKb === undefined || Number.isNaN(sizeKb)) return "—";
  if (sizeKb < 1024) return `${sizeKb} KB`;
  return `${(sizeKb / 1024).toFixed(1).replace(/\.0$/, "")} MB`;
}
