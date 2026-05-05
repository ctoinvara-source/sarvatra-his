import type { Department, LogEntry, LogType } from "@/backend";
import { Department as DeptEnum, LogType as LogTypeEnum } from "@/backend";
import { cn, formatTimestamp } from "@/lib/utils";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Search,
} from "lucide-react";
import { useMemo, useState } from "react";

interface LogTableProps {
  logs: LogEntry[];
  loading?: boolean;
  pageSize?: number;
  className?: string;
}

const LOG_TYPE_COLORS: Record<LogType, string> = {
  [LogTypeEnum.Error_]: "text-red-400",
  [LogTypeEnum.System]: "text-primary",
  [LogTypeEnum.Command]: "text-amber-400",
  [LogTypeEnum.Alert]: "text-orange-400",
  [LogTypeEnum.AIDecision]: "text-accent",
  [LogTypeEnum.UserAction]: "text-green-400",
};

type SortDir = "asc" | "desc";
type SortKey = "timestamp" | "userId" | "logType" | "department";

const PAGE_SIZE_DEFAULT = 25;

export function LogTable({
  logs,
  loading,
  pageSize = PAGE_SIZE_DEFAULT,
  className,
}: LogTableProps) {
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("timestamp");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<LogType | "">("");
  const [filterDept, setFilterDept] = useState<Department | "">("");

  const filtered = useMemo(() => {
    let result = [...logs];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (l) =>
          l.message.toLowerCase().includes(q) ||
          l.userId.toLowerCase().includes(q) ||
          (l.metadata?.toLowerCase().includes(q) ?? false),
      );
    }
    if (filterType) result = result.filter((l) => l.logType === filterType);
    if (filterDept) result = result.filter((l) => l.department === filterDept);

    result.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "timestamp") {
        cmp = Number(a.timestamp) - Number(b.timestamp);
      } else if (sortKey === "userId") {
        cmp = a.userId.localeCompare(b.userId);
      } else if (sortKey === "logType") {
        cmp = a.logType.localeCompare(b.logType);
      } else if (sortKey === "department") {
        cmp = (a.department ?? "").localeCompare(b.department ?? "");
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
    return result;
  }, [logs, search, sortKey, sortDir, filterType, filterDept]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice(page * pageSize, (page + 1) * pageSize);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
    setPage(0);
  };

  const SortIcon = ({ k }: { k: SortKey }) => {
    if (sortKey !== k) return <span className="opacity-20">↕</span>;
    return sortDir === "asc" ? (
      <ChevronUp className="w-3 h-3" />
    ) : (
      <ChevronDown className="w-3 h-3" />
    );
  };

  return (
    <div
      className={cn(
        "rounded-sm border border-border bg-card overflow-hidden",
        className,
      )}
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 p-3 border-b border-border bg-muted">
        <div className="relative flex-1 min-w-40">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            placeholder="Search logs..."
            className="w-full pl-7 pr-3 py-1.5 bg-background border border-input rounded-sm text-xs font-mono focus:outline-none focus:border-primary"
            data-ocid="log-table.search_input"
          />
        </div>
        <select
          value={filterType}
          onChange={(e) => {
            setFilterType(e.target.value as LogType | "");
            setPage(0);
          }}
          className="bg-background border border-input rounded-sm px-2 py-1.5 text-xs font-mono focus:outline-none focus:border-primary"
          data-ocid="log-table.type_select"
        >
          <option value="">All Types</option>
          {Object.values(LogTypeEnum).map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <select
          value={filterDept}
          onChange={(e) => {
            setFilterDept(e.target.value as Department | "");
            setPage(0);
          }}
          className="bg-background border border-input rounded-sm px-2 py-1.5 text-xs font-mono focus:outline-none focus:border-primary"
          data-ocid="log-table.dept_select"
        >
          <option value="">All Depts</option>
          {Object.values(DeptEnum).map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        <span className="text-xs font-mono text-muted-foreground ml-auto">
          {filtered.length} entries
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs font-mono">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              {(
                [
                  ["timestamp", "TIMESTAMP"],
                  ["logType", "TYPE"],
                  ["department", "DEPT"],
                  ["userId", "USER"],
                ] as [SortKey, string][]
              ).map(([key, label]) => (
                <th
                  key={key}
                  className="text-left px-0 py-0 cursor-pointer hover:text-foreground select-none"
                  data-ocid={`log-table.sort.${key}`}
                >
                  <button
                    type="button"
                    className="w-full text-left px-3 py-2 flex items-center gap-1 tracking-widest"
                    onClick={() => handleSort(key)}
                  >
                    {label} <SortIcon k={key} />
                  </button>
                </th>
              ))}
              <th className="text-left px-3 py-2 tracking-widest">MESSAGE</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td
                  colSpan={5}
                  className="px-3 py-8 text-center text-muted-foreground"
                >
                  <div
                    className="flex items-center justify-center gap-2"
                    data-ocid="log-table.loading_state"
                  >
                    <span className="animate-pulse">▋</span> LOADING LOGS...
                  </div>
                </td>
              </tr>
            )}
            {!loading && paginated.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-3 py-8 text-center text-muted-foreground"
                  data-ocid="log-table.empty_state"
                >
                  NO LOG ENTRIES FOUND
                </td>
              </tr>
            )}
            {paginated.map((log, i) => {
              const id = String(log.id);
              const isExpanded = expandedId === id;
              return (
                <>
                  <tr
                    key={id}
                    className={cn(
                      "border-b border-border cursor-pointer transition-colors",
                      "hover:bg-muted",
                      isExpanded && "bg-muted",
                    )}
                    onClick={() => setExpandedId(isExpanded ? null : id)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && setExpandedId(isExpanded ? null : id)
                    }
                    tabIndex={0}
                    data-ocid={`log-table.item.${i + 1}`}
                  >
                    <td className="px-3 py-2 text-muted-foreground whitespace-nowrap">
                      {formatTimestamp(log.timestamp)}
                    </td>
                    <td
                      className={cn(
                        "px-3 py-2 whitespace-nowrap",
                        LOG_TYPE_COLORS[log.logType],
                      )}
                    >
                      {log.logType}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground whitespace-nowrap">
                      {log.department ?? "—"}
                    </td>
                    <td className="px-3 py-2 text-foreground whitespace-nowrap">
                      {log.userId}
                    </td>
                    <td className="px-3 py-2 text-foreground max-w-md truncate">
                      {log.message}
                    </td>
                  </tr>
                  {isExpanded && (
                    <tr
                      key={`${id}-expand`}
                      className="bg-muted border-b border-border"
                    >
                      <td colSpan={5} className="px-6 py-3">
                        <p className="text-xs text-foreground">{log.message}</p>
                        {log.metadata && (
                          <p className="text-xs text-muted-foreground mt-1">
                            <span className="text-primary">META:</span>{" "}
                            {log.metadata}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground mt-1">
                          ID: {String(log.id)} | TS: {String(log.timestamp)}
                        </p>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-3 py-2 border-t border-border bg-muted">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="p-1 rounded disabled:opacity-40 hover:text-primary transition-colors"
            data-ocid="log-table.pagination_prev"
          >
            <ChevronLeft className="w-3 h-3" />
          </button>
          <span className="text-xs font-mono text-muted-foreground">
            PAGE {page + 1} / {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
            className="p-1 rounded disabled:opacity-40 hover:text-primary transition-colors"
            data-ocid="log-table.pagination_next"
          >
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
}
