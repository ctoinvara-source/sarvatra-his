import { createActor } from "@/backend";
import type { Department, LogEntry, LogFilter, LogType } from "@/backend";
import { useAuthStore } from "@/stores/auth";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useLogs(filter: LogFilter = {}) {
  const { actor, isFetching } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);

  return useQuery<LogEntry[]>({
    queryKey: ["logs", JSON.stringify(filter), sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) return [];
      return actor.getLogs(sessionId, filter);
    },
    enabled: !!sessionId && !isFetching,
    refetchInterval: 60_000,
    staleTime: 55_000,
  });
}

export function useSearchLogs(searchTerm: string) {
  const { actor, isFetching } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);

  return useQuery<LogEntry[]>({
    queryKey: ["logs-search", searchTerm, sessionId],
    queryFn: async () => {
      if (!actor || !sessionId || !searchTerm.trim()) return [];
      return actor.searchLogs(sessionId, searchTerm);
    },
    enabled: !!sessionId && !isFetching && searchTerm.trim().length > 0,
    staleTime: 30_000,
  });
}

export function useAddLog() {
  const { actor } = useActor(createActor);
  const sessionId = useAuthStore((s) => s.sessionId);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      department,
      logType,
      message,
      metadata,
    }: {
      department: Department | null;
      logType: LogType;
      message: string;
      metadata?: string;
    }) => {
      if (!actor || !sessionId) throw new Error("Not authenticated");
      return actor.addLog(
        sessionId,
        department,
        logType,
        message,
        metadata ?? null,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["logs"] });
    },
  });
}
