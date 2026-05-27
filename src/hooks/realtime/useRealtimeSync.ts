import { type RealtimePostgresChangesPayload } from "@supabase/supabase-js"; // 1. Import typu
import { useEffect } from "react";

import { supabase } from "../../lib/supabase";

export function useRealtimeSync<T extends Record<string, unknown>>(
  table: string,
  onEvent: (payload: RealtimePostgresChangesPayload<T>) => void,
) {
  useEffect(() => {
    const channel = supabase
      .channel(`${table}-realtime`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table },
        (payload) => onEvent(payload as RealtimePostgresChangesPayload<T>),
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [table, onEvent]);
}
