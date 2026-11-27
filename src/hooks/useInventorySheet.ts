import { useCallback, useEffect, useRef, useState } from 'react';
import {
  EMPTY_STOCK_DATA,
  GOOGLE_SHEET_ID,
  GOOGLE_SHEET_NAME,
  SHEET_CODE_TO_KEY,
  type StockData,
} from '../types/inventory';

interface GvizCell {
  v?: string | number | null;
  f?: string | null;
}

interface GvizRow {
  c?: Array<GvizCell | null>;
}

interface GvizResponse {
  table?: {
    rows?: GvizRow[];
  };
}

declare global {
  interface Window {
    handleSheetJSONP?: (data: GvizResponse) => void;
  }
}

function parseSheetResponse(data: GvizResponse): StockData {
  const nextStock: StockData = { ...EMPTY_STOCK_DATA };

  if (!data?.table?.rows) {
    return nextStock;
  }

  for (const row of data.table.rows) {
    if (!row?.c) continue;

    for (let i = 0; i < row.c.length; i++) {
      const cell: GvizCell | null = row.c[i] ?? null;
      if (!cell || ((cell.v === undefined || cell.v === null) && !cell.f)) {
        continue;
      }

      const rawLabel: string | number | null | undefined =
        cell.v !== undefined && cell.v !== null ? cell.v : cell.f;
      const normalized: string = String(rawLabel ?? '')
        .trim()
        .toLowerCase()
        .replace(/\s+/g, ' ');

      const stockKey = SHEET_CODE_TO_KEY[normalized];
      if (!stockKey) continue;

      let neighborVal = 0;
      for (let j = i + 1; j < row.c.length; j++) {
        const neighbor: GvizCell | null = row.c[j] ?? null;
        if (!neighbor) continue;

        const rawVal: string | number | null | undefined =
          neighbor.v !== undefined && neighbor.v !== null
            ? neighbor.v
            : neighbor.f;

        if (rawVal !== undefined && rawVal !== null) {
          const cleaned = String(rawVal).replace(/,/g, '').trim();
          if (cleaned !== '') {
            const parsed = Number.parseFloat(cleaned);
            if (!Number.isNaN(parsed)) {
              neighborVal = parsed;
              break;
            }
          }
        }
      }

      nextStock[stockKey] = neighborVal;
    }
  }

  return nextStock;
}

export function useInventorySheet(intervalMs = 5000) {
  const [stock, setStock] = useState<StockData>(EMPTY_STOCK_DATA);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  const [autoSync, setAutoSync] = useState<boolean>(true);

  const timeoutRef = useRef<number | null>(null);

  const fetchSheetData = useCallback(() => {
    setIsRefreshing(true);

    const existing = document.getElementById('gviz-jsonp-script');
    if (existing) {
      existing.remove();
    }

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    const script = document.createElement('script');
    script.id = 'gviz-jsonp-script';
    script.async = true;
    script.src = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?sheet=${encodeURIComponent(
      GOOGLE_SHEET_NAME
    )}&tqx=responseHandler:handleSheetJSONP&t=${Date.now()}`;

    script.onerror = () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      setError('Unable to reach Google Sheets. Check network connection or sheet sharing settings.');
      setIsLoading(false);
      setIsRefreshing(false);
    };

    timeoutRef.current = window.setTimeout(() => {
      setError('Google Sheets request timed out. Retrying on next sync cycle.');
      setIsLoading(false);
      setIsRefreshing(false);
    }, 10000);

    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    window.handleSheetJSONP = (data: GvizResponse) => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      try {
        const parsed = parseSheetResponse(data);
        setStock(parsed);
        setError(null);
        setLastSyncedAt(new Date());
      } catch {
        setError('Failed to parse inventory rows from Google Sheets.');
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
      }
    };

    fetchSheetData();

    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      const script = document.getElementById('gviz-jsonp-script');
      if (script) script.remove();
      delete window.handleSheetJSONP;
    };
  }, [fetchSheetData]);

  useEffect(() => {
    if (!autoSync) return;
    const timer = window.setInterval(fetchSheetData, intervalMs);
    return () => window.clearInterval(timer);
  }, [autoSync, fetchSheetData, intervalMs]);

  return {
    stock,
    isLoading,
    isRefreshing,
    error,
    lastSyncedAt,
    autoSync,
    setAutoSync,
    refresh: fetchSheetData,
  };
}
