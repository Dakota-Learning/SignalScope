
import Link from "next/link";
import { MoreHorizontal, ExternalLink } from "lucide-react";

interface Scan {
  id: string;
  website: string;
  status: "Completed" | "Scanning" | "Failed";
  health: number | null;
  issues: number | null;
  scannedAt: string;
}

const recentScans: Scan[] = [
  {
    id: "scan-001",
    website: "riversidecounseling.com",
    status: "Completed",
    health: 92,
    issues: 4,
    scannedAt: "12 min ago",
  },
  {
    id: "scan-002",
    website: "hopewelltherapy.com",
    status: "Scanning",
    health: null,
    issues: null,
    scannedAt: "24 min ago",
  },
  {
    id: "scan-003",
    website: "fullcirclecounseling.com",
    status: "Completed",
    health: 78,
    issues: 12,
    scannedAt: "41 min ago",
  },
  
];

function StatusBadge({ status }: { status: Scan["status"] }) {
  const styles = {
    Completed: "bg-success/10 text-success border-success/20",
    Scanning: "bg-primary/10 text-primary border-primary/20",
    Failed: "bg-danger/10 text-danger border-danger/20",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${styles[status]}`}
    >
      {status === "Scanning" && (
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
      )}
      {status}
    </span>
  );
}

export default function RecentScans() {
  return (
    <section className="w-full overflow-hidden rounded-2xl border border-border bg-surface">
      {/* Section heading */}
      <div className="flex items-center justify-between border-b border-border px-5 py-3 sm:px-6">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">
            Recent Scans
          </h2>
          <p className="mt-1 text-xs text-text-secondary">
            Your latest website analysis activity
          </p>
        </div>

        <Link
          href="/scans"
          className="flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-secondary"
        >
          View All
          <ExternalLink size={14} />
        </Link>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[700px] border-collapse text-left">
          <thead>
            <tr className="border-b border-border bg-surface-elevated/40">
              <th className="px-6 lg:px-4 py-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
                Website
              </th>
              <th className="px-6 lg:px-4  py-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
                Status
              </th>
              <th className="px-6 lg:px-4  py-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
                Health Score
              </th>
              <th className="px-6 lg:px-4  py-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
                Issues
              </th>
              <th className="px-6 lg:px-4  py-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
                Scanned
              </th>
              <th className="px-6 lg:px-2  py-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
              </th>
            </tr>
          </thead>

          <tbody>
            {recentScans.map((scan) => (
              <tr
                key={scan.id}
                className="border-b border-border/70 transition-colors last:border-0 hover:bg-surface-elevated/40"
              >
                <td className="whitespace-nowrap px-6 lg:px-4  py-5">
                  <span className="text-sm font-medium text-text-primary">
                    {scan.website}
                  </span>
                </td>

                <td className="px-6 lg:px-4 py-5">
                  <StatusBadge status={scan.status} />
                </td>

                <td className="px-6 lg:px-4 py-5">
                  <span className="text-sm font-semibold tabular-nums text-text-primary">
                    {scan.health !== null ? `${scan.health}%` : "—"}
                  </span>
                </td>

                <td className="px-6 lg:px-4 py-5">
                  <span className="text-sm tabular-nums text-text-secondary">
                    {scan.issues !== null ? scan.issues : "—"}
                  </span>
                </td>

                <td className="whitespace-nowrap px-6 lg:px-4 py-5">
                  <span className="text-sm text-text-secondary">
                    {scan.scannedAt}
                  </span>
                </td>

                <td className="px-6 lg:px-2 py-5">
                  <button
                    type="button"
                    aria-label={`Actions for ${scan.website}`}
                    className="rounded-lg p-2 text-text-secondary transition-colors hover:bg-surface-elevated hover:text-text-primary"
                  >
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
